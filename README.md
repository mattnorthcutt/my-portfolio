# Matthew Northcutt · Developer Portfolio

A static React and TypeScript portfolio with a home page and two case studies. Vite builds one HTML file for each page. Shared navigation and project asset URLs use the configured GitHub Pages base, `/my-portfolio/`.

## Develop and verify

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm test
```

Open the development or preview URL under `/my-portfolio/`. Playwright runs against the built site in desktop and mobile Chromium and checks direct navigation, refreshes, base-aware assets, accessibility, and keyboard navigation.

## Release

Select GitHub Actions as the Pages source. The Portfolio workflow runs checks on pull requests and main. Dispatch it from main to deploy after verifying content. The deployment only runs after checks pass.

The project screenshots come from the DIY Project Planner release material and the tracked MealMate gallery. The public résumé is tracked in [issue #5](https://github.com/mattnorthcutt/my-portfolio/issues/5).
