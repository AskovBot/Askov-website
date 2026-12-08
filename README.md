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

## Deploy

The site is a static build and can be hosted anywhere that serves static
files, including GitHub Pages.

## License

MIT
