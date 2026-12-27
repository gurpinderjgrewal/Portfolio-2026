# Portfolio 2026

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
