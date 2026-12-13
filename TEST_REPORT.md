# Verification report

The counted suite comprises **42 executed cases, 42 passed, 0 failed** on the final build. This includes 39 named checks in qa/test.mjs plus three network profiles in qa/network.mjs. Each viewport or profile is one case even when it has multiple assertions. The six baseline and six final Lighthouse runs, diagnostic iterations, artifact inspections and manual checks are separate. Logs and screenshots are in the accompanying evidence ZIP.

## How to repeat

Use Node 24, npm 11. Install with `npm ci` and `npm ci --prefix qa`. Run `npm run lint` and `npm run build`. Install the matching browsers with `qa/node_modules/.bin/playwright install chromium firefox webkit` where permitted. Run `npm test` with port 4278 free. Optional ENGINE values are chromium, firefox and webkit. The clipboard permission case runs only on Chromium. SHOTS selects a screenshot output directory. CHROME_PATH selects an existing Chromium binary. For the additional three profiles and Lighthouse, follow PERFORMANCE_REPORT.md.

## Automated coverage

| Cases | Result | Coverage |
|---|---|---|
| 19 | PASS | Reflow, page width, navigation clearance, minimum control height, preview bounds, forward and reverse hero |
| 3 | PASS | 125%, 150%, 200% effective zoom by CSS viewport and device scale, each at three starting sizes |
| 1 | PASS | Touch menu, changing viewport height, rotation, Experience anchor |
| 2 | PASS | Sticky project and screen synchronization, rapid forward/backward movement and refresh in project two |
| 4 | PASS | axe-core 4.14.1, 390 and 1440, light and dark, page plus open dialog in each |
| 1 | PASS | Keyboard skip, sections, browser history, Escape and focus return for every dialog, close buttons, footer, reduced motion |
| 1 | PASS | Pause/resume skills, theme persistence, rapid presses |
| 1 | PASS | PDF download and signature, mailto and profile href values, internal targets |
| 2 | PASS | Clipboard success and unavailable clipboard with visible manual alternative |
| 3 | PASS | JavaScript disabled, resource timeouts, offline after load |
| 1 | PASS | CSP, metadata, JSON-LD graph, assets including 404.html, HTTP 404 on missing path |
| 1 | PASS | html-validate recommended rules for both generated pages and css-tree parsing of minified CSS |
| 3 | PASS | Fast, slow 4G, slow 3G including refresh during load and scroll samples |

Chromium 156 on Debian Linux was driven by Playwright 1.66. The viewport matrix was 320×568, 360×740, 375×812, 390×844, 412×915, 430×932, 480×854, 768×1024, 820×1180, 1024×768, 1280×720, 1366×768, 1440×900, 1536×864, 1920×1080, 2560×1440, 844×390, 667×375 and 915×412. Viewport and touch emulation are not physical devices. Address-bar resizing was approximated by changing height. Native browser zoom controls and notched safe areas were not exercised.

## Findings and follow-up

- The first run passed 36/39. Two refresh checks exposed both an ambiguous heading selector and scroll restoration to the wrong project. The test now selects the article heading. Static geometry and scroll anchoring were corrected. Independent spot checks retained scroll positions at 2346 and 2785 CSS pixels after reload. The remaining case flagged generated HTML conventions. The renderer now normalizes void elements and uses explicit document structure. All three cases passed on rerun.
- Before fixes, axe found one contrast rule affecting six inactive elements at both baseline widths. The final eight scans found zero violations. A separately inspected keyboard sequence at 390 px followed skip link, brand, menu, Work, Escape, Hire me, theme, View work, notes and Close. Focus returned to the triggering control with a 3px outline. These were scripted keyboard inputs with visual review. A human screen reader audit and formal WCAG certification are still outstanding.
- Compared 390, 768, 1366, 1440 and 2560 full-page captures and an 844×390 landscape view. The Mumbai label now clears the nav. Full-page capture includes the blank scroll travel of sticky elements. Forward/reverse checks sample the actual interaction separately.
- No unexpected console errors, page exceptions or failed requests surfaced in the final suite. The blocked-resource case intentionally fails scripts, fonts and images. A loaded session retained project dialogs offline. No offline-first guarantee, service worker, backend, auth, analytics, contact-form endpoint or remote API exists. Cold offline loading is unsupported.
- Production and separate QA npm audits reported zero known vulnerabilities. A reserved .invalid URL in an isolated build exercised URL generation, subpath caching, sitemap XML parsing, canonical and social tags, 404 home URL and source-map exclusion. The domain fixture is not part of the release.
- GitHub profile returned HTTP 200. The LinkedIn link exactly matches the uploaded document. Its live response was **BLOCKED** by the outbound proxy (403), including retry. No email was sent. The public PDF was rendered and reviewed, with one page, three non-telephone links and no telephone number in the extracted text.
- **BLOCKED** Firefox and WebKit installation, including separate WebKit retry. The browser CDN returned 403 Domain forbidden. Only Chromium was available. Real Safari, Edge, Samsung Internet, iOS and Android hardware, actual assistive technology, production redirects, CDNs and real-user timings remain **NOT TESTED**. Run the engine commands above where downloads are allowed.
