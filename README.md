# Sanduni Liyanage · portfolio

**Live: [sanduni-liyanage.vercel.app](https://sanduni-liyanage.vercel.app)**

My personal site: the projects I have built, what my part was on team projects, and how I work.
Every number on it links to the document that measured it, and it keeps working offline once opened.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # type-check, lint and tests
npm run build && npm start
```

Node 20 or later.

## How it is put together

- **Next.js (App Router), TypeScript, Tailwind CSS v4.** Every page is static: the home page and one
  case study per project, generated from `src/content/projects.ts`.
- **Theme and reading depth** are attributes on `<html>` (`data-theme`, `data-depth`), set before the
  first paint by a small script in `src/app/layout.tsx`, so there is no flash. Dark is the default; a
  choice is remembered. "Quick read / Deep dive" opens or closes the engineering detail everywhere.
- **Figures with sources:** `src/content/figures.ts` holds every number with how it was measured. The
  footnote marks open a popover (the Popover API) with the method and a link.
- **Flaglane's rollout, live:** `src/lib/bucketing.ts` is a port of Flaglane's SDK bucketing
  (MurmurHash3 x86_32 of `salt:userKey`, mod 10,000). `tests/bucketing.test.ts` checks it against
  Flaglane's own parity vectors, computed by the reference C implementation.
- **Offline:** `src/app/sw.js/route.ts` generates the service worker at build time from the project
  list: pages are network-first with a cache fallback, hashed assets and images cache-first.
- **Screenshots are real:** each one was captured from the project running (the Moneyora release APK
  on an emulator, Flaglane and CoreHR locally, the Waypoint Loader against its mock transport,
  FairReach from its Docker images). Nothing is mocked up.

```
src/
  app/            layout, home, /work/[slug] case studies, service worker, link preview image
  components/     sections, frames, theme and depth switches, footnotes, rollout demo
  content/        site.ts, figures.ts, projects.ts, profile.ts: all copy and facts live here
  lib/            bucketing.ts
public/
  images/         WebP screenshots and photos
  cv/             the CV offered for download
tests/            bucketing parity, and content checks (every image exists, every figure has a source)
```

## Editing content

- A new project or a changed fact: `src/content/projects.ts`. Team projects must say exactly what was
  mine (`myPart`) and who built the rest (`credits`); the tests fail otherwise.
- A new number: add it to `src/content/figures.ts` with its `source` and, where there is one, `href`.
- The CV: replace `public/cv/Sanduni-Liyanage-CV.pdf`.

## Deploying

Import the repository on Vercel; no settings are needed. Vercel provides the production URL used in
the page metadata (`VERCEL_PROJECT_PRODUCTION_URL`); set `NEXT_PUBLIC_SITE_URL` to override it.
