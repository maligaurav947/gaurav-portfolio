# Portfolio production audit

**READY WITH MINOR LIMITATIONS** for release preparation. No website, infrastructure, domain or Git remote was changed outside the local workspace. The deliverable is a React/Vite source tree. Set the approved HTTPS URL and review client disclosures before deploying.

## Issue register

20 findings, 16 fixed and 4 open. Severity is based on impact for this informational site. Remaining findings are 0 critical, 0 high, 2 medium and 2 low.

| ID | Severity | Original issue and files | Remediation and evidence |
|---|---|---|---|
| 01 | High | Empty HTML without JS, index.html and src/main.jsx | Build-time React HTML and hydration via scripts/render.mjs. No-JS and timeout cases pass. |
| 02 | High | Inactive project contrast, src/App.css | Replaced blanket opacity with readable secondary text. Six failing elements cleared. |
| 03 | Medium | Short landscape nav covered location, App.css | Responsive clearance and short-height rules. See 844 comparisons. |
| 04 | Medium | Mobile section links absent, App.jsx and App.css | Native disclosure, keyboard close, touch navigation and safe-area spacing. |
| 05 | Medium | No recruiter résumé access, App.jsx and public | Downloadable phone-redacted PDF with working local download and profile links. |
| 06 | Medium | No skip link or distinct project names for controls, App.jsx and Work.jsx | Skip navigation, explicit dialog names, native fallback and focus checks. |
| 07 | Medium | Moving skills lacked pause, App.jsx and App.css | Pause control plus offscreen suspension, reduced motion retained. |
| 08 | Medium | Clipboard failure was silent, App.jsx | Announced state plus selectable address. Tested both branches. |
| 09 | Medium | Scroll reads mixed with writes and repeated state updates, useScroll.js | Grouped reads, cached nodes and guarded state changes. Sticky, reload and resize checks pass. |
| 10 | Medium | Missing sharing, indexing and structured metadata, index.html and scripts | Local icons and social card, Person and WebSite graph, robots and release URL generation verified with fixture. |
| 11 | Medium | Incorrect unknown-path behavior, vite.config.js and scripts | MPA preview mode returns 404 and build emits custom error page. Host mapping still requires configuration. |
| 12 | Medium | No delivery policy template, scripts/policy.mjs | Local CSP and defensive headers, generated _headers for supporting hosts. No third-party runtime scripts. |
| 13 | Low | Unused starter assets and devtools, public, src/assets and manifests | Removed five unreferenced assets and four devtool packages. Production still builds. |
| 14 | Low | No durable automation, qa and package.json | Separately locked Playwright, axe, validation, network and Lighthouse tooling. |
| 15 | Low | Missing delivery and rollback guide, README and DEPLOYMENT | Reproducible commands, archive and release gates. |
| 16 | Low | Missing interaction feedback, App.css | Hover, pressed and focus styling, stronger outlines, keyboard and theme checks. |
| 17 | Medium | Release origin and host policy unconfirmed | OPEN. Set SITE_URL and verify redirects, caching, TLS, 404 handling and compression with the owner. |
| 18 | Medium | Browser and assistive coverage incomplete | OPEN. Run Firefox, WebKit, hardware and screen reader checks. See TEST_REPORT. |
| 19 | Low | LinkedIn live validation | OPEN. Check from an unrestricted network. |
| 20 | Low | Public client references | OPEN. Confirm permission for named clients, product details, dates and metrics on the page and PDF. |

## Security and scope

Reviewed tracked source, dependency manifests and public assets. No hardcoded credentials, tracked environment files, insecure remote runtime requests, third-party analytics, sensitive production logging or untrusted HTML inputs were identified. This is a defensive source review, not a penetration test or guarantee. The only site preference stored is theme, guarded against storage failures. The contact link launches a mail app. Copying requires an explicit click. The private uploaded document and phone link are excluded. The contact email, name, professional links, education and employment information are public in the release candidate. There is no submission service requiring cookies, CSRF, rate limiting or spam controls.

The supplied résumé was used for the career details. Illustrations remain labelled as illustrative. No client screenshots or invented store links were added. Future changes to employment or achievement details should be reflected in the PDF, social image and metadata as well as the React components.

## Change inventory

Created public/apple-touch-icon.png, public/social.png, public/gaurav-mali.pdf, scripts/policy.mjs, scripts/render.mjs, qa/package.json, qa/package-lock.json, qa/test.mjs, qa/network.mjs, qa/lighthouse.sh and the four audit, test, performance and deployment documents.

Modified .gitignore, README.md, eslint.config.js, index.html, package.json, package-lock.json, src/App.css, src/App.jsx, src/Work.jsx, src/main.jsx, src/useScroll.js and vite.config.js. Removed public/favicon.svg, public/icons.svg, src/assets/hero.png, src/assets/react.svg and src/assets/vite.svg. Vite’s dist and .render directories are regenerated and excluded.

Recovery source is commit 2d4b1ba and baseline.zip. The evidence archive holds the before/after screenshots, raw Lighthouse reports, checklist and run logs. TEST_REPORT.md records actual coverage and exclusions. PERFORMANCE_REPORT.md records the median measurements and tradeoffs.

## Readiness scorecard

| Category | Before | After | Status |
|---|---|---|---|
| UI/UX | Missing motion and failure controls | Pause, feedback and clearer controls | PASS |
| Responsiveness | Landscape overlap | 19 viewport layouts passed | PASS |
| Mobile Performance | 97 | 100 | PASS |
| Desktop Performance | 100 | 100 | PASS |
| SEO | 91 | 100 locally, origin pending | PARTIAL |
| Accessibility | 95, six failing elements | 100, axe clear, human review pending | PARTIAL |
| Best Practices | 100 | 100 | PASS |
| Security | No header configuration | Policy tested locally, host pending | PARTIAL |
| Functionality | No résumé, JS required | 42 cases passed, LinkedIn live check blocked | PARTIAL |
| Animation Performance | No frame sample | 57–59 callbacks/s in lab | PASS |
| Browser Compatibility | Chromium | Chromium only | PARTIAL |
| Code Quality | No test suite | Lint, validation, regression suite | PASS |
| Content Quality | Résumé unavailable | Download verified, disclosure review pending | PARTIAL |
| Deployment Readiness | Missing release and rollback steps | Build verified, host configuration pending | PARTIAL |
