# Askov Website

The official website for [Askov](https://github.com/AskovBot) — your future
favorite bot on GitHub. Askov writes code, builds APIs, and much more.

## Stack

- TypeScript only — a small static site generator in `src/` (no framework)
- [Vite](https://vite.dev) for the CSS build and the preview server

## Development

```sh
npm install
npm run dev
```

The dev server watches `src/` and `public/`, rebuilds on change and serves
the site at http://localhost:5173/.

## Build

```sh
npm run build
```

One command builds everything into `dist/`: Vite bundles the CSS from
`src/styles/global.css`, the generator in `src/build.ts` renders the pages
from the TypeScript components and data in `src/`, and writes `sitemap.xml`
and `robots.txt` for the configured site.

## Typecheck

```sh
npm run typecheck
```

## Configuration

The build reads two environment variables. The defaults target GitHub Pages
(`https://askovbot.github.io/Askov-website`).

- `SITE_URL` — public origin, without a trailing slash
- `BASE_PATH` — URL prefix the site is served under (use `/` for a
  root-hosted site)

GitHub Pages (default):

```sh
npm run build
```

Vercel (root-hosted):

```sh
SITE_URL=https://askov-website.vercel.app BASE_PATH=/ npm run build
```

## Pages

- `/` — Home (in Portuguese)
- `/features/` — Capabilities
- `/add/` — How to add Askov to your repository
- `/docs/` — Documentation
- `/faq/` — Frequently asked questions
- `/changelog/` — Release history

## Languages

The site is published in three languages: Portuguese (`pt-br`), English
(`en`) and Spanish (`es`). **Portuguese is the default language: the root
pages (`/`, `/features/`, ...) are the pt-br version.** Every page also
exists under `/language/<locale>/`, for example `/language/en/` (home in
English), `/language/pt-br/features/` and `/language/es/docs/`.

- Dictionaries live in `src/i18n/` (`en.ts`, `pt-br.ts`, `es.ts`) with the
  registry and URL helpers in `src/i18n/index.ts`. The default locale is
  `DEFAULT_LOCALE` (`"pt-br"`); the pt-br dictionary holds the canonical
  copy and the other two are translations of it.
- `src/build.ts` renders every page in the root pt-br tree and in all
  three localized trees (28 pages). Components take the page context and
  the dictionary, so no component is duplicated per language.
- The header has a language switcher (EN | PT-BR | ES) that links to the
  same page in the other languages. From the root (pt-br) it links to
  `/language/en/...` and `/language/es/...`; from a localized tree, the
  PT-BR link goes back to the root page.
- SEO: the root page is the canonical pt-br version, so every pt-br page
  (root and `/language/pt-br/`) uses the root URL as its canonical.
  Each page carries its own `lang` attribute and `hreflang` links to
  every version (`en` → `/language/en/...`, `pt-BR` → root,
  `es` → `/language/es/...`) plus `x-default` pointing at the root page.
  The generated `sitemap.xml` lists only canonical URLs (18: root pt-br
  + en + es); `/language/pt-br/` pages are left out because they
  duplicate the root pages.

## Backend and API

`src/server.ts` is a small backend in TypeScript (Node only, no new
dependencies) that serves the static front-end from `dist/` and an API on
the same server. It does not rebuild the site: run `npm run build` first,
or use `npm start`, which builds for local serving and then starts the
server.

```sh
npm start
# or, with a custom port:
PORT=8080 npm start
```

The server listens on `PORT` (default 3000) and serves the site at
http://localhost:3000/.

### API endpoints

- `GET /api/status` — name, version, uptime, available locales, default
  locale and page counts.
- `GET /api/capabilities` — the real capability list, the same as
  `/features/` (pt-br by default; `?locale=en` or `?locale=es` for the
  other languages).
- `GET /api/locales` — the three locales with their name and route.
- `GET /api/health` — `{ "status": "ok", ... }`.

Example:

```sh
curl http://localhost:3000/api/status
```

```json
{
  "name": "Askov",
  "version": "0.1.0",
  "status": "ok",
  "uptimeSeconds": 42,
  "defaultLocale": "pt-br",
  "locales": ["en", "pt-br", "es"],
  "pages": 7,
  "renderedPages": 28
}
```

Unknown paths return the 404 page (the one matching the requested
locale when it exists), and unknown `/api/` paths return a JSON 404.
Non-GET requests to `/api/` return 405.

The backend is for running where Node is available. The GitHub Pages
workflow and the static Vercel deploy are unchanged and serve only the
static files from `dist/` — they do not run this backend, and no
automatic backend deploy is set up.

## robots.txt

`public/robots.txt` allows crawling of the whole site and points at the
sitemap. The build resolves the `__SITEMAP_URL__` placeholder to the
sitemap URL of the configured environment, so `dist/robots.txt` is
correct on both GitHub Pages and Vercel:

```
User-agent: *
Allow: /

Sitemap: https://askovbot.github.io/Askov-website/sitemap.xml
```

## Design and motion

- Dark theme with pink accent, Inter with an `apple-system` fallback.
- Entrance animations (fade + slight rise) with staggered delays between
  cards, hover lift and a glowing border on feature cards, button lift,
  an animated underline on menu links and an animated pink glow with a
  gently floating wolf avatar in the hero.
- Scroll reveal runs on a small inline script in the layout
  (`IntersectionObserver`, no external library) and the header gains a
  shadow and stronger blur while scrolling. Anchor scrolling is smooth.
- All motion respects `prefers-reduced-motion`: animations are disabled
  and revealed content stays visible.

## Project structure

```
src/
  build.ts      Static site generator (Vite CSS build + HTML pages)
  dev.ts        Dev server with rebuild on change
  server.ts     Backend: serves dist/ and the /api/* endpoints
  static.ts     Shared static-file serving (MIME, 404 page)
  site.ts       Site config from SITE_URL/BASE_PATH, URL helpers
  pages.ts      Page registry
  pages/        Home, Capabilities, Add, Docs, FAQ, Changelog, 404
  components/   layout, header, footer, hero, featureGrid, steps,
                faq, callToAction
  data/         capabilities, faq, docs (locale-aware getters)
  i18n/         en, pt-br and es dictionaries, locale registry
  styles/       global.css
public/         askov.jpg, favicon.svg, vercel.json, robots.txt
vite.config.ts  Vite build (CSS entry, public dir, manifest)
.github/
  workflows/    deploy.yml — automatic deploy to GitHub Pages
```

## Deploy

Every push to `main` builds the site and deploys it to GitHub Pages
automatically (see `.github/workflows/deploy.yml`). The site is a static
build and can also be hosted anywhere that serves static files.

## License

MIT
