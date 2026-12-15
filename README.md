# 박서윤 포트폴리오

Frontend Developer portfolio. One full-screen hero for now: the headline loses
its word "불편함" to blur until you point at it, with a short code snippet below.

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Motion

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit the content

Everything you would want to change is in [`src/content/site.ts`](src/content/site.ts):
the header mark, role, name, headline, nav links, location and stack.

**Experience counter.** Set `facts.careerStart` to your first working day
(`"YYYY-MM-DD"`). The page then shows `N년 N개월 N일차 (N년차)`, counting that day as
day 1. Until it is set, the placeholder `N년 N개월 N일차 (N년차)` is shown.

## Design

- Palette and themes: CSS variables in [`src/app/globals.css`](src/app/globals.css),
  mapped into Tailwind (`bg-bg`, `text-ink`, `text-muted`, `border-line`,
  `text-terra`, `text-accent`, `text-sage`). Dark mode follows the system and
  can be toggled; the choice is saved in `localStorage` and applied before
  first paint.
- Fonts are self-hosted through Fontsource, so builds make no font requests:
  Hanken Grotesk + Noto Sans KR (display), IBM Plex Sans KR (body), DM Mono (labels).
- Layout: a 12-column grid. At 1001px and wider the facts sit at the bottom
  right, on the same row as the code block. Below that everything stacks and the
  nav collapses into a menu.
- A side project with a write-up has full-screen pages with scroll snapping
  (mandatory above 1000px wide and 640px tall, proximity otherwise); its first
  page lists the others.

## Structure

```
src/
  app/            layout (fonts, theme init), page, global styles
  components/     Header, MobileMenu, ThemeToggle, Hero, CodeBlock, Facts, Reveal
  content/site.ts copy and links
  lib/seo.ts      metadata, canonical URLs and JSON-LD
  lib/experience.ts  N년 N개월 N일차 (N년차) formatter
```

## Deploy

Import the repository in Vercel; no configuration is needed.

## SEO and GEO

- Titles, descriptions, canonical URLs and JSON-LD come from
  [`src/lib/seo.ts`](src/lib/seo.ts), built from `site.ts`.
- `/sitemap.xml`, `/robots.txt`, `/llms.txt` and the share image are generated;
  a page whose nav entry is `ready: true` is added to the sitemap and `llms.txt`.
  Give a new page `pageMetadata("/path")` in its metadata.
- The origin is the Vercel production domain. Set `NEXT_PUBLIC_SITE_URL` to
  override it, for example with a custom domain.

## Analytics

- **Vercel Web Analytics and Speed Insights** are in `layout.tsx`. Turn each on
  once in the Vercel dashboard (project → Analytics / Speed Insights).
- **Google Analytics 4** uses the measurement ID in `layout.tsx` on production
  only, not in development or Vercel previews. Set `NEXT_PUBLIC_GA_ID` to use an
  ID anywhere, or leave it empty to turn GA off (locally in `.env.local`; on
  Vercel under Settings → Environment Variables).

## Letters (`/letters`)

Anonymous letters to me, drawn as a three.js sky that follows the theme: one 3D star
per letter on the dark theme, one paper plane on the light one. Click one to read it;
a letter can carry one photo.
Photos are shrunk in the browser first, which also drops the location data in them.

Setup (the page is empty in production until this is done):

1. Create a Supabase project and run [`supabase/letters.sql`](supabase/letters.sql)
   in its SQL editor (table, row level security and the photo bucket).
2. Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and `LETTERS_ADMIN_TOKEN`
   (see `.env.example`) in Vercel. They are server only.
3. Notes go live at once. To delete one, sign in with the token at
   `/letters/admin`. Writers are limited to 3 notes per 10 minutes, links
   are refused, and a hidden field catches simple bots.

`next dev` without Supabase keeps notes in memory so the page can be tried locally.
