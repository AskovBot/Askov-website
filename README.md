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

- `/` — Home
- `/features/` — Capabilities
- `/add/` — How to add Askov to your repository
- `/docs/` — Documentation
- `/faq/` — Frequently asked questions
- `/changelog/` — Release history

## Languages

The site is published in three languages: English (`en`), Portuguese
(`pt-br`) and Spanish (`es`). The root pages (`/`, `/features/`, ...) are
the English version. Every page also exists under `/language/<locale>/`,
for example `/language/pt-br/` (home in Portuguese),
`/language/pt-br/features/` and `/language/es/docs/`.

- Dictionaries live in `src/i18n/` (`en.ts`, `pt-br.ts`, `es.ts`) with the
  registry and URL helpers in `src/i18n/index.ts`. The English dictionary
  holds the canonical copy; the other two are translations of it.
- `src/build.ts` renders every page in the root English tree and in all
  three localized trees (28 pages). Components take the page context and
  the dictionary, so no component is duplicated per language.
- The header has a language switcher (EN | PT-BR | ES) that links to the
  same page in the other languages.
- Each page carries its own `lang` attribute, a localized canonical URL
  and `hreflang` links to every version (`en`, `pt-BR`, `es`) plus
  `x-default` pointing at the root English page. The generated
  `sitemap.xml` lists all localized URLs.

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
  site.ts       Site config from SITE_URL/BASE_PATH, URL helpers
  pages.ts      Page registry
  pages/        Home, Capabilities, Add, Docs, FAQ, Changelog, 404
  components/   layout, header, footer, hero, featureGrid, steps,
                faq, callToAction
  data/         capabilities, faq, docs (locale-aware getters)
  i18n/         en, pt-br and es dictionaries, locale registry
  styles/       global.css
public/         askov.jpg, favicon.svg, vercel.json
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
