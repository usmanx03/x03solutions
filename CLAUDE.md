# x03solutions website

Static Astro site for x03solutions: simple pages plus a Markdown blog. Hosted on GitHub Pages at https://x03solutions.com.

## Running it

- **Claude: don't run builds, servers or tests, and don't fetch pages.** Make the change, then list what the user should test. The user runs the build, the dev server and the testing. Only run them when explicitly asked, and then use WSL.
- Run everything in **WSL** with **npm**. No global `astro` command: use the npm scripts.
- Node 24 (see `.nvmrc`; run `nvm use` first). Astro needs Node >= 22.23.4.
- `npm run dev -- --background` starts the dev server in the background. Manage it with `npm run astro -- dev stop`, `... dev status`, `... dev logs`.
- `npm run build` builds to `dist/`. `npm run preview` serves the build.

## Deploy

- Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml` (official `withastro/action`). Watch runs in the repo's Actions tab; "Run workflow" there redeploys without a push.
- GitHub Settings → Pages → Source is **GitHub Actions**. Custom domain comes from `public/CNAME`; `site` in `astro.config.mjs` is the domain, and there is no `base`.
- Commit `package-lock.json`: the action uses it to install with npm.
- The same workflow auto-publishes the blog: it wakes hourly from 09:17 to 18:17 Pakistan time and runs `scripts/publish-draft.mjs`, which publishes one random `draft: true` post about once a week (random day and hour, at least 3 days apart), commits it as `github-actions[bot]`, then builds and deploys. Runs that publish nothing skip the build.
- Actions → Deploy to GitHub Pages → Run workflow: tick "publish now" to publish one random draft immediately; leave it unticked to just redeploy.
- The bot commits to `main` as `content(blog): publish <slug>`, so always `git pull` before pushing.
- Commit messages follow Conventional Commits: `feat:` new feature, `fix:` bug fix, `docs:` documentation, `chore:` upkeep, `ci:` workflow changes, and our own `content(blog):` for adding, editing or publishing posts.

## Docs

Use the Astro MCP (`search_astro_docs`) before writing Astro code, so the code follows the current docs and not older versions. Current Astro: 7.x.

## Where things are

- `src/site.ts`: site details (emails, founder, LinkedIn, reply time) and the main menu.
- `src/layouts/BaseLayout.astro`: `<head>`, header, footer and the nav script for every page.
- `src/components/`: Header, Footer, SketchButton, CtaBand (blue contact band), PageHead, FramedPhoto, PostCard, Brand, Arrow.
- `src/pages/`: one file per page (`about.astro` → `/about/`). `404.astro` builds `404.html` for GitHub Pages.
- `src/pages/blog/[...page].astro`: blog list, 10 posts a page, newest as the big card. Pager shows only when there are more than 10 posts.
- `src/pages/blog/[id].astro`: one page per post at `/blog/<file-name>/`.
- `src/pages/rss.xml.ts`: RSS feed. The sitemap comes from `@astrojs/sitemap`.
- `src/content.config.ts`: the `blog` collection and its fields.
- `src/lib/posts.ts`: `getPosts()` (published posts only, newest first), card colours, dates. Always use it instead of calling `getCollection('blog')` directly.
- `src/styles/global.css`: the whole design. `src/scripts/nav.js`: mobile menu, header line, copy buttons.
- `src/assets/`: logo and photos, optimized by `astro:assets`. `public/`: favicon, og-image, robots.txt.

## Blog workflow

1. Add `src/content/blog/<slug>.md`. The file name is the URL and must never change once a post is live.
2. Front matter (these fields only): `title`, `description` (lead, card text and meta description), `pubDate` (YYYY-MM-DD), `tag`, `draft`.
3. Only `draft: false` is live. Hidden posts are hidden everywhere: dev server, live build, RSS and sitemap. The dev server shows exactly what goes live.
   - `draft: false`: live.
   - `draft: true`: finished and queued. The weekly robot picks one at random, sets `draft: false` and `pubDate` to that day. Queued posts still need some `pubDate` (any date) to pass the build; the robot overwrites it.
   - No `draft:` line: work in progress. Hidden, and never auto-published.
4. To publish by hand instead: set `draft: false`, set `pubDate`, push. That counts as the week's post.
5. Keep it simple: no images, no authors, no extra fields. Card colours alternate blue and peach by position in the list.

## Design rules (from the design guide)

- Two things only: simple design (clean type, calm colour blocks, white space) and hand-drawn doodles. No shadows, except the flat offset edge on a hovered button.
- Colours: blue #004AAD (hover #00357D), peach #FFF1E4 (text #B5532A), warm white #FFFDF9 (soft sections #F6F1EA), yellow #FFD25E, ink #1D1B19 (soft #5B5650), light blue #EAF1FC.
- Fonts (Google Fonts): Libre Caslon Text for headings, Source Sans 3 for body, Caveat for short handwritten notes only.
- Every button is a hand-drawn `SketchButton`; no underlined text links used as buttons. Main action solid blue.
- One page width (1180px `.wrap`) for header, sections and footer.
- Every page except Contact ends with a `CtaBand`.

## Writing rules

- Write the name as **x03solutions**: x03 in blue, solutions in black (`<Brand />` in page text).
- Few, short sentences. Speak like a person.
- Never invent testimonials, numbers or people. Every statistic names its source (who, which survey or study, which year).
- No jargon. The only security line is "you decide what your AI can see and change".
- Contact details only on the Contact page, and the founder's email on About.
- Blog: useful information in plain words, not marketing; plain titles; no author shown; the blog speaks as x03solutions.

### Words to use and avoid

Check every new page and post against this list before it goes live (`draft: true` posts publish without another review).

| Avoid                                                                                                                                      | Use instead                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| typing, type in, typed (about work)                                                                                                        | data entry, enter, fill in. "Typing" is fine only for someone writing a message.   |
| digitize, digitization                                                                                                                     | digitalize                                                                         |
| MCP, Model Context Protocol, API, integration layer                                                                                        | "connect your AI to your system", "a common way for AI to connect to software"     |
| ROI                                                                                                                                        | "what it's worth", "what it returns"                                               |
| payment gateway, webhook, SaaS, stack, backend                                                                                             | say what it does in plain words                                                    |
| SME(s)                                                                                                                                     | small and medium-sized businesses, small business                                  |
| digital transformation (our own voice)                                                                                                     | changing how the business works. Fine when quoting a study that uses the term.     |
| seamless, leverage, robust, cutting-edge, game-changer, revolutionize, empower, unlock, synergy, streamline, solution(s) as a generic noun | plain verbs: works, uses, saves, helps, connects. The "Solutions" page name stays. |
| X03 Solutions, X03, x03 solutions                                                                                                          | x03solutions                                                                       |
