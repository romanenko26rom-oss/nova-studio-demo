# Verification

The frontend-only revision was checked on December 1, 2026 using Node.js 22, Next.js 16.4.6 and Chromium.

| Check                                | Result                                                                |
| ------------------------------------ | --------------------------------------------------------------------- |
| ESLint and strict TypeScript         | Passed                                                                |
| Vitest                               | 3 passed                                                              |
| Static export                        | Passed, including every concept case study, service and article       |
| Playwright against the static export | 14 passed                                                             |
| Responsive checks                    | 12 routes across 10 viewport sizes, with no horizontal page overflow  |
| Automated accessibility              | No violations of the selected WCAG rules on five representative pages |

The responsive checks covered widths of 280, 320, 390, 540, 768, 844, 1024, 1440, 1920 and 2560 pixels, including a landscape phone. The tests also exercised mobile navigation and focus return, portfolio filters and list view, FAQ opening and closing, reduced motion, browser-only form validation, offline contact completion and the dashboard demo. Dashboard coverage includes the navbar entry, invalid credentials, sign-in, session persistence on refresh, activity search and filtering, and sign-out. Additional browser checks cover the sign-in loading screen, the animated metrics, Chart.js drawing and series controls, the mobile activity cards, and navigation transitions across all six public navbar links.

## Reproduce

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
NOVA_PLAYWRIGHT_BUILD=true npm run test:e2e
```
