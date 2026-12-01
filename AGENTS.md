# Nova Studio development notes

- Use Node.js 22+ and the checked-in npm lockfile.
- Build all routes for static export. Add new portfolio or journal entries to the bundled content and include their paths in static generation.
- Keep form submissions in browser memory and use sample data in the dashboard.
- Preserve semantic HTML, keyboard navigation, visible focus, and reduced-motion behavior.
- Run lint, type checking, Vitest, the static build, and the Playwright suite before release.
