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
3. Only `draft: false` publishes. `draft: true`, or no `draft:` line, keeps the post hidden everywhere: dev server, live build, RSS and sitemap. The dev server shows exactly what goes live.
4. To publish: set `draft: false`, set `pubDate` to the publish date, push.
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
- Say "data entry", never "typing". Say "digitalize", never "digitize".
- Never invent testimonials, numbers or people.
- No jargon (no MCP, payment gateways, security talk beyond "you decide what your AI can see and change").
- Contact details only on the Contact page, and the founder's email on About.
- Blog: useful information in plain words, not marketing; plain titles; no author shown; the blog speaks as x03solutions.
