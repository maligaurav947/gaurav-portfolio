# Local performance report

Lighthouse 13.8.0, Chromium 156.0.8078.79, Debian Linux, Vite preview, cold navigations. Each cell is the median of three runs of the same preset on the original 2d4b1ba and release candidate. These are lab snapshots. They do not measure a real host, users, field INP or field Core Web Vitals. Original and final previews used local ports 4175 and 4190 respectively. The final preview included the security policy. See the evidence archive for 12 full reports.

| Metric | Before mobile | After mobile | Before desktop | After desktop |
|---|---:|---:|---:|---:|
| Performance | 97 | 100 | 100 | 100 |
| Accessibility | 95 | 100 | 95 | 100 |
| Best practices | 100 | 100 | 100 | 100 |
| SEO | 91 | 100 | 91 | 100 |
| FCP, ms | 760 | 762 | 214 | 221 |
| LCP, ms | 760 | 1809 | 214 | 221 |
| Total blocking time, ms | 195 | 57 | 0.3 | 0 |
| Layout shift | 0.0045 | 0 | 0.0060 | 0 |
| Initial server response, ms | 4 | 5 | 3 | 9 |
| Initial transfer, bytes | 152505 | 163193 | 152505 | 163193 |

Mobile performance runs were 99/97/96 before and 100/99/100 after. All desktop scores for performance were 100. Local initial server response is a network diagnostic, not public TTFB. TBT is not INP. The mobile LCP candidate changed from the introductory paragraph to the phone clock revealed during hydration. This increased median LCP by about 1.05 s. The slowest final mobile LCP was 1.86 s rounded up, within 2.5 s. Track it again on the real host. The first static rendering experiment shifted the hero by 0.87 CLS. Matching stage geometry during hydration eliminated this in the final runs.

| Raw file bytes | Before | After |
|---|---:|---:|
| HTML after build | 658 | 23091 |
| Minified JavaScript | 237635 | 240873 |
| Minified CSS | 12622 | 16934 |
| Local WOFF2 fonts | 71340 | 71340 |

Static markup makes content available before JS and increased initial transfer by 10,688 bytes. The production build minifies scripts and CSS, preloads both local fonts, and retains the inline vector phone illustrations. The new social PNG and résumé PDF are fetched separately when needed. No gallery of raster images needs responsive conversion. A single small React page shares state and uses nearly all components immediately. Splitting its project text into deferred requests would hurt static availability. Script and layout costs were reduced by reading geometry before writes, updating project state only at boundaries and pausing the skills loop offscreen. Cache headers for hashed assets are generated. Verify actual caching and compression after hosting.

## Additional lab checks

In a 390 × 844 Chromium viewport with cache disabled, the fast, slow 4G and slow 3G simulations gave FCP of 292, 652 and 1468 ms. Navigation responseStart was 16, 8 and 16 ms locally. The simulated connections use 40000/1600/400 kbps and 0/150/400 ms configured latency. A reload during the last navigation exercised recovery. A 1.5-second automated down-and-back scroll recorded 58, 57 and 59 animation callbacks per second. These samples cannot guarantee compositor frame rate on real mobile hardware. There is no before frame trace.

## Reproduce

Run the preview as described in DEPLOYMENT.md. In a second shell with CHROME_PATH set to the installed Chromium executable, run `node qa/network.mjs` and then `bash qa/lighthouse.sh qa-results`. URL defaults to the preview on port 4190. Run sequentially without other load. The audit environment required the isolated Chromium launcher’s no-sandbox flag. On a normal workstation retain the browser sandbox. Do not serve benchmark results publicly.
