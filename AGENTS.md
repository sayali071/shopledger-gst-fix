# Repository Guidelines

## Project Structure & Module Organization

This repository is a small Node.js and Express application. `server.js` configures the HTTP app and mounts routers. `routes/` contains endpoint handlers; `lib/` contains business logic for orders, pricing, tax, coupons, inventory, customer ledger, reports, invoices, dates, and JSON storage. `public/` holds the browser UI (`index.html`, `js/`, and `css/`). `config.js` contains shop and business-rule configuration. `data/db.json` is the application’s persisted sample/runtime data. `docs/` contains project documentation and diagrams. No test directory or test files are currently present.

## Build, Test, and Development Commands

- `npm start` — start the Express server (defaults to port 3000; set `PORT` to override).
- `npm test` — currently a placeholder that exits with an error; no automated test suite is configured.

There is no build, lint, or format script in `package.json`. Make changes in the source files directly and describe any manual verification performed in the pull request.

## Coding Style & Naming Conventions

Follow the existing CommonJS JavaScript style: `require()` imports, `module.exports`/`exports`, two-space indentation, semicolons, and single-quoted strings. Keep route handlers in the matching router and reusable business rules in `lib/`; avoid duplicating calculations across modules. Use descriptive lower camel case for functions and variables, and lowercase filenames such as `gst-reconciliation.js` if a new module is needed. No formatter or linter is configured, so match nearby code consistently.

## Testing Guidelines

No test framework or coverage requirement is configured. For logic changes, add focused tests if introducing a test setup, and cover boundary cases such as stock limits, coupon minimums, GST fallback rates, and Khata credit limits. Do not report `npm test` as passing: it is currently a placeholder failure.

## Commits & Pull Requests

Commit history was unavailable in this checkout, so no established commit-message convention could be confirmed. Use a short imperative subject, for example `Fix invoice GST slab calculation`. Pull requests should explain the behavior change, list affected routes/modules, include manual verification steps, and attach UI screenshots when browser-visible screens change. Call out any changes to `data/db.json` or business rules explicitly.

## Security & Configuration Tips

Keep secrets and deployment-specific settings out of source control. Treat `data/db.json` as business data: avoid committing real customer details, and take care when changing storage behavior. Review authorization and input validation when adding endpoints.
