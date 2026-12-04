# Phase-one React migration

## Scope

- 56 Vue modules converted into independently stored React modules: 41 views,
  14 shared components and the application shell.
- 37 existing active route records preserved, including authentication guards,
  dynamic parameters and the accounting alias.
- Three previously dormant views exposed at `/home`, `/blog` and
  `/blog/:id/:slug`; `/` retains the PWA installation flow.
- Assets, Persian font, Bootstrap layout, scoped styles, validation utilities,
  request payloads and endpoint paths carried over.
- Existing Django 3.2.7 / DRF 3.12.4 contracts retained. No backend changes.
- The inventory maps every original module to its React file in
  `migration-inventory.json`.

## Transitional architecture

`src/views` and `src/components` contain actual React function components with
React element trees. They neither mount Vue nor embed the old site in an iframe.

To preserve legacy behavior before page-by-page refactoring, each converted
module retains its data/method/computed definitions. `src/migration/runtime.jsx`
adapts these definitions to React hooks, subscriptions and component lifecycle.
The temporary `$store`, `$route`, `$router`, `$refs` and `$emit` interfaces let
existing API handlers continue to operate while the rendering is handled by
React. Timers are canceled on unmount. This is intentionally a transitional
port, not the final idiomatic React architecture.

- `src/app/store.js`: shared state, token persistence and session verification.
- `src/app/router.js`: route matching, guarded navigation, history and named URLs.
- `src/app/routes.js`: migrated route records.
- `src/app/icons.js`: icon registration; old icon markup renders as React SVGs.
- `src/migration/DatePicker.jsx`: React Persian date picker and HH:mm time input.
- `src/utils`: native ESM copies of the old validation and API transport helpers.
- `src/styles`: migrated CSS, including component scope attributes.

Vue compiler packages are development-only tools for the one-time conversion;
the application has no Vue runtime dependency. `npm run migrate:legacy` reads
`../goshe_v2/src` and overwrites generated modules, styles, utilities and routes.
Do not rerun it over manually refactored React pages. Generated output is kept
in the new repository and does not need the Vue project to build or run.

StrictMode double mount effects are disabled during this stage because some
legacy mount handlers perform writes such as marking conversations read.
Bootstrap was upgraded to 5.3.9 after the initial port. A compatibility adapter
translates legacy markup at render time and a small stylesheet retains removed
patterns. jQuery and Popover remain available for the next refactor.

## Tests

`npm test` covers:

| File | Coverage |
| --- | --- |
| `tests/routes.test.jsx` | Every active route mounts and finishes initial mocked requests; route priority, aliases, guards and unknown-page fallback |
| `tests/components.test.jsx` | All 14 shared components with their prop contracts; inherited star colors |
| `tests/flows.test.jsx` | OTP validation, normalization, login and retry; category navigation/search; dashboard editing/service switch; extra phone validation; booking and conflicts; reservation lists/cancellation; payment verification; call log amounts/status; messaging multipart data; exam creation; ticket validation; profile completion; revenue withdrawal; accounting access, selection watchers and idempotent retry; shared shell navigation |
| `tests/contracts.test.js` | API URL boundaries, response validation, pagination/media normalization, payment callback/return paths, IBAN checksum, identity fields, consultant hours/prices and terms |
| `tests/runtime.test.jsx` | Nested state, checkbox/select numeric values, Persian picker time output, icon rendering, polling cleanup, named URLs, internal-only navigation and Bootstrap modal opening/closing |

## Validation and remaining work

After the Bootstrap 5 upgrade, 131 tests passed, including migrated modal,
collapse, dropdown and Popover interactions. Production build and lint passed.
Browser visual parity has not been verified.

Verified on 2026-12-01: 126 tests passed across five test files, production build
passed, lint exited successfully with zero errors and 162 legacy-code warnings.
Vite served `/category` with HTTP 200 on `127.0.0.1:5173`.

- Automated tests use mocked API responses. They do not prove compatibility
  with every live response, permission combination or browser/device.
- Build succeeds. It reports a large initial bundle; route/icon splitting is
  deferred to the optimization stage.
- Lint has no errors but retains warnings in copied legacy handlers (unused
  variables, constant conditions and expressions). The generated mutable-state
  bridge is exempt from React compiler immutability/ref rules; hook ordering
  remains checked. The React compiler is not enabled.
- Browser HTTP smoke checks confirm Vite serves deep links. Visual browser QA
  and real-backend acceptance testing remain to be done.
- Payments, call/SMS delivery, file uploads, accounting exports and actual
  reservations must be checked against a development backend and test gateway
  before replacing the Vue deployment.
- `views/posts/Add.jsx` and the duplicate `views/App.jsx` were already inactive
  legacy modules. They are included in the conversion inventory but are not
  routed. The Add draft uses an unfinished `/item/` contract and requires a
  separate product/API decision before activation; `/create-article/` remains
  the existing article creation route.
- Legacy placeholder behavior, such as the call blacklist method which has no
  backend write in the Vue source, is not presented as a completed feature.

No existing `.env` files were read, no production operations were performed,
and no commit or push was made.
