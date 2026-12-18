// Publishes one random `draft: true` post, about once a week.
// Run hourly by .github/workflows/deploy.yml from 09:17 to 18:17 Pakistan time.
//   --now      skip the weekly rule and publish one right away
//   --dry-run  only print what would happen, change nothing
import fs from 'node:fs';
import path from 'node:path';

const BLOG_DIR = 'src/content/blog';
const TIME_ZONE = 'Asia/Karachi';
const FIRST_HOUR = 9;
const LAST_HOUR = 18;
const MIN_GAP_DAYS = 3;
const DAY_MS = 86_400_000;

const args = new Set(process.argv.slice(2));
const publishNow = args.has('--now');
const dryRun = args.has('--dry-run');

const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---/;

function readPost(file) {
  const text = fs.readFileSync(file, 'utf8');
  const frontMatter = text.match(FRONT_MATTER)?.[1];
  if (frontMatter === undefined) return null;
  return {
    file,
    text,
    frontMatter,
    draft: frontMatter.match(/^draft:[ \t]*(true|false)[ \t]*$/m)?.[1],
    pubDate: frontMatter.match(/^pubDate:[ \t]*["']?(\d{4}-\d{2}-\d{2})/m)?.[1],
  };
}

function today() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: TIME_ZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      hourCycle: 'h23',
      weekday: 'short',
    })
      .formatToParts(new Date())
      .map((part) => [part.type, part.value]),
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    hour: Number(parts.hour),
    weekday: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(parts.weekday),
  };
}

const dayNumber = (date) => Date.parse(`${date}T00:00:00Z`) / DAY_MS;

// One post a week, at a random hourly slot. Each run publishes with a chance of
// 1 in (slots left this week), which spreads the time evenly and makes the last
// slot of the week certain.
function weeklyRule(now, lastPublishedDay) {
  const todayDay = dayNumber(now.date);
  const weekStart = todayDay - now.weekday;
  if (lastPublishedDay >= weekStart) return { go: false, reason: 'a post already went live this week' };
  if (todayDay < lastPublishedDay + MIN_GAP_DAYS) return { go: false, reason: `waiting for the ${MIN_GAP_DAYS}-day gap` };
  if (now.hour < FIRST_HOUR) return { go: false, reason: 'before publishing hours' };

  const hour = Math.min(now.hour, LAST_HOUR);
  const slotsPerDay = LAST_HOUR - FIRST_HOUR + 1;
  const slotsLeft = LAST_HOUR - hour + 1 + (6 - now.weekday) * slotsPerDay;
  const go = Math.random() < 1 / slotsLeft;
  return { go, reason: `${go ? 'picked' : 'not'} this slot (chance 1 in ${slotsLeft})` };
}

function report(line) {
  console.log(line);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${line}\n`);
}

function setOutputs(values) {
  if (dryRun || !process.env.GITHUB_OUTPUT) return;
  const lines = Object.entries(values).map(([key, value]) => `${key}=${value}\n`);
  fs.appendFileSync(process.env.GITHUB_OUTPUT, lines.join(''));
}

const posts = fs
  .readdirSync(BLOG_DIR)
  .filter((name) => name.endsWith('.md'))
  .map((name) => readPost(path.join(BLOG_DIR, name)))
  .filter(Boolean);

const ready = posts.filter((post) => post.draft === 'true');
const lastPublishedDay = Math.max(
  -Infinity,
  ...posts.filter((post) => post.draft === 'false' && post.pubDate).map((post) => dayNumber(post.pubDate)),
);
const now = today();

if (!publishNow) {
  const rule = weeklyRule(now, lastPublishedDay);
  if (!rule.go) {
    report(`Nothing published: ${rule.reason}. ${ready.length} ready posts.`);
    setOutputs({ published: 'false' });
    process.exit(0);
  }
}

if (ready.length === 0) {
  console.log('::warning::No draft: true posts left. Add more posts to keep the weekly blog going.');
  report('Nothing published: no draft: true posts left.');
  setOutputs({ published: 'false' });
  process.exit(0);
}

const post = ready[Math.floor(Math.random() * ready.length)];
const name = path.basename(post.file);

if (dryRun) {
  report(`Dry run: would publish ${name} with pubDate ${now.date}. ${ready.length} ready posts.`);
  process.exit(0);
}

let frontMatter = post.frontMatter.replace(/^draft:[ \t]*true[ \t]*$/m, 'draft: false');
frontMatter = /^pubDate:.*$/m.test(frontMatter)
  ? frontMatter.replace(/^pubDate:.*$/m, `pubDate: ${now.date}`)
  : `${frontMatter}\npubDate: ${now.date}`;
fs.writeFileSync(post.file, post.text.replace(post.frontMatter, () => frontMatter), 'utf8');

report(`Published ${name} with pubDate ${now.date}. ${ready.length - 1} ready posts left.`);
setOutputs({ published: 'true', file: name });
