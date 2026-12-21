# Repository Guidelines

## Project Structure & Module Organization

This repository is a small Node.js and Express application. `server.js` configures the HTTP app and mounts routers. `routes/` contains endpoint handlers; `lib/` contains business logic for orders, pricing, tax, coupons, inventory, customer ledger, reports, invoices, dates, and JSON storage. `public/` holds the browser UI (`index.html`, `js/`, and `css/`). `config.js` contains shop and business-rule configuration. `data/db.json` is the application’s persisted sample/runtime data. `docs/` contains project documentation and diagrams. `test/` contains tests using Node.js’s built-in test runner.

## Build, Test, and Development Commands

- `npm start` — start the Express server (defaults to port 3000; set `PORT` to override).
- `npm test` — runs the automated tests with Node.js’s built-in test runner (`node --test`).

There is no build, lint, or format script in `package.json`. Make changes in the source files directly and describe any manual verification performed in the pull request.

## Coding Style & Naming Conventions

Follow the existing CommonJS JavaScript style: `require()` imports, `module.exports`/`exports`, two-space indentation, semicolons, and single-quoted strings. Keep route handlers in the matching router and reusable business rules in `lib/`; avoid duplicating calculations across modules. Use descriptive lower camel case for functions and variables, and lowercase filenames such as `gst-reconciliation.js` if a new module is needed. No formatter or linter is configured, so match nearby code consistently.

## Testing Guidelines

Tests use Node.js’s built-in test runner; there is no separate test framework or coverage requirement configured. `test/invoice.test.js` checks that invoice calculations match checkout calculations for representative GST slab and coupon cases, including saved order lines without an explicit `gstRate`. Run `npm test` before reporting test results. Add focused cases for relevant behavior, including boundaries such as stock limits, coupon minimums, GST fallback rates, and Khata credit limits; the current suite does not cover all of these areas.

## Commits & Pull Requests

Commit history was unavailable in this checkout, so no established commit-message convention could be confirmed. Use a short imperative subject, for example `Fix invoice GST slab calculation`. Pull requests should explain the behavior change, list affected routes/modules, include manual verification steps, and attach UI screenshots when browser-visible screens change. Call out any changes to `data/db.json` or business rules explicitly.

## Security & Configuration Tips

Keep secrets and deployment-specific settings out of source control. Treat `data/db.json` as business data: avoid committing real customer details, and take care when changing storage behavior. Review authorization and input validation when adding endpoints.
