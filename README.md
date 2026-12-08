# Askov Website

The official website for [Askov](https://github.com/AskovBot) — your future
favorite bot on GitHub. Askov writes code, builds APIs, and much more.

## Stack

- [Astro](https://astro.build) with TypeScript (Vite under the hood)
- Java — a dependency-free API service in `java/`

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

The static site is generated into `dist/`.

## Typecheck

```sh
npm run typecheck
```

## Java API service

The `java/` directory contains a small, dependency-free Java HTTP server that
serves the same status and capability data shown on the site. See
[`java/README.md`](java/README.md) for build and run instructions.

## Pages

- `/` — Home
- `/features/` — Capabilities
- `/add/` — How to add Askov to your repository
- `/docs/` — Documentation
- `/faq/` — Frequently asked questions
- `/changelog/` — Release history

## Project structure

```
src/
  layouts/      BaseLayout with SEO, Open Graph, and navigation
  components/   Header, Footer, Hero, FeatureGrid, Steps, Faq,
                CallToAction, CodeBlock, CapabilityCard
  pages/        Home, Capabilities, Add, Docs, FAQ, Changelog, 404
  data/         capabilities, faq, docs
  styles/       global.css
public/         askov.jpg, favicon.svg, robots.txt, sitemap.xml
java/           Dependency-free Java API service
.github/
  workflows/    deploy.yml — automatic deploy to GitHub Pages
```

## Deploy

Every push to `main` builds the site and deploys it to GitHub Pages
automatically (see `.github/workflows/deploy.yml`). The site is a static
build and can also be hosted anywhere that serves static files.

## License

MIT
