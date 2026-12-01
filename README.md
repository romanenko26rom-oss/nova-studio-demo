# Nova Studio

Nova Studio is a self-initiated frontend portfolio for a fictional digital agency. It includes a responsive homepage, an animated FAQ, six concept case studies, services, a searchable journal, demo forms, and a studio dashboard with demo sign-in and sample data.

## Run locally

Use Node.js 22+ and npm.

```bash
npm ci
npm run dev
```

Open [the homepage](http://localhost:3000), [the project inquiry demo](http://localhost:3000/start-project/), or [dashboard sign-in](http://localhost:3000/admin/login/). The contact and inquiry forms validate sample entries in the browser.

Choose **Open Dashboard**, then enter `demo@demo.com` and `password@123` or select **Use demo credentials**. The sign-in is a browser-only demonstration that uses session storage. The dashboard data is public sample content bundled with the site.

The dashboard includes a responsive Chart.js bar chart. Hover over or tap the bars to inspect hours, use the series buttons to filter the chart, or open **View monthly values** for a text view. Demo sign-in shows a brief loading state before the dashboard cards, numbers and chart animate in. The public navbar links also animate the incoming page. These effects honor reduced-motion preferences.

## Build and preview

```bash
npm run build
npm run preview -- 3000 --bind localhost
```

The build produces a self-contained static site in `out/`. The preview command serves those files using Python 3. Deploy the contents of `out/` to any static host. See [deployment instructions](docs/deployment.md) for directory routes, the custom 404 page and optional canonical URL configuration.

## Verify

```bash
npm run lint
npm run typecheck
npm test
npx playwright install chromium
NOVA_PLAYWRIGHT_BUILD=true npm run test:e2e
```

The browser tests in this mode use the static build from the previous step. See [test coverage and results](docs/testing.md).

## Project notes

- [Architecture](docs/architecture.md)
- [Design system and artwork prompts](docs/design-system.md)
- [Portfolio case study](docs/portfolio-case-study.md)
- [Desktop preview](docs/screenshots/desktop.png) and [mobile preview](docs/screenshots/mobile.png)
- [Expanded FAQ on mobile](docs/screenshots/faq-mobile.png)

- [Dashboard preview](docs/screenshots/admin-demo.png) and [demo sign-in](docs/screenshots/dashboard-sign-in.png)
