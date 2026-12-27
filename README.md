# Portfolio 2026

[![CI/CD](https://github.com/gurpinderjgrewal/Portfolio-2026/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/gurpinderjgrewal/Portfolio-2026/actions/workflows/ci-cd.yml)

Gurpinder Grewal's portfolio website. Built with Next.js, React, TypeScript and Three.js.

## Run it on a server

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/gurpinderjgrewal/Portfolio-2026.git
cd Portfolio-2026
npm ci          # downloads all the modules
npm run build   # builds the site
npm start       # runs it on http://localhost:3000
```

To use another port, run `npm start -- -p 8080`.

## Work on it

```bash
npm install
npm run dev     # updates in the browser as you edit
```

To change the words on the site, edit `src/content/portfolio.ts`.

## Test it

```bash
npm test            # unit tests
npm run lint        # code style
npm run typecheck   # TypeScript

npx playwright install chromium   # once, to get the test browser
npm run build && npm run test:e2e # opens the built site at desktop, tablet and phone sizes
```

## CI/CD

GitHub Actions runs `.github/workflows/ci-cd.yml` on every pull request and every push to `main`:

1. **Checks:** lint, TypeScript and unit tests.
2. **Build:** builds the site, then runs the browser tests against it.
3. **Release:** on `main` only, once everything passes, saves the built site as the "Latest build" release.

It doesn't deploy to a server yet. To run the released build on a machine, download `portfolio.tar.gz` from the release, then:

```bash
mkdir portfolio && tar -xzf portfolio.tar.gz -C portfolio && cd portfolio
npm ci --omit=dev
npm start
```

## What is where

| Folder | What it holds |
| --- | --- |
| `src/app` | The page, the layout, and the error and not-found pages |
| `src/components` | One file for each part of the page |
| `src/content` | All the text on the site |
| `src/lib` | The 3D stars, the typing effect and the loading progress |
| `src/styles` | One stylesheet for each part of the page |
| `tests/unit` | Tests for components and logic |
| `tests/e2e` | Tests in a real browser |
