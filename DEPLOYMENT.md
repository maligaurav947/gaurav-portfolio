# Deploying Gaurav Mali’s portfolio

Select GitHub Actions under Settings → Pages → Build and deployment → Source. The workflow in `.github/workflows/deploy.yml` builds and publishes `dist` on pushes to `master`. To deploy manually, run Deploy portfolio to GitHub Pages from Actions on `master`. Update SITE_URL in the workflow if the domain changes.

## Build a release

1. Confirm the final HTTPS directory URL, including any project path and trailing slash. Check client permissions for CRISP, DROANA, Paramatrix, CSC and ConvX, the performance numbers, and the public résumé. Confirm the email address and social profiles. The PDF omits the private phone number.
2. Use Node 24 and npm 11. From the repository root, run the commands below in Bash. Supply the confirmed URL at the prompt. For PowerShell, set the same process environment variable with `$env:SITE_URL = Read-Host 'HTTPS directory URL'`. The renderer reads the process environment directly. It does not load .env files.

       npm ci
       npm ci --prefix qa
       npm run lint
       read -r -p 'HTTPS directory URL ending in / ' SITE_URL
       export SITE_URL
       test -n "$SITE_URL" && npm run build
       test -s dist/sitemap.xml
       qa/node_modules/.bin/playwright install chromium
       npm test
       npm run preview -- --port 4190 --strictPort

3. Review the preview and the generated canonical, robots.txt, sitemap.xml, JSON-LD, Open Graph and Twitter URLs. A local build without SITE_URL deliberately omits absolute URLs and the sitemap. Never deploy a local test URL. The temporary .render directory contains build intermediates. Publish **only dist/** after approval. Never upload the working tree, test evidence, original attachment or node_modules.
4. On the current static host set the build command to `npm ci && npm run build`, output to `dist`, and SITE_URL as above. Preserve relative asset paths. Keep the last successful artifact. If GitHub Pages is chosen, use Settings → Pages → GitHub Actions and upload dist with the official Pages artifact and deploy actions after approval. Serving the source branch directly leaves the JSX unbuilt.
5. Map unknown paths to 404.html with HTTP 404. No catch-all index rewrite. The host must serve index.html for the directory URL. Require HTTPS, redirect HTTP and alternate hosts to the chosen origin while preserving paths. Check TLS before enabling HSTS. No DNS changes are needed for this local audit.

## Delivery policy

The build emits dist/_headers for hosts supporting that syntax. Other hosts need equivalent settings from scripts/policy.mjs. GitHub Pages does not support arbitrary headers. If strict policy is required, arrange equivalent controls on the existing CDN. The CSP permits inline styles for React CSS variables. It denies remote scripts, framing, plugins and form submissions. Contact uses mailto, with no form POST. Only enable the generated one-year HSTS rule on a verified HTTPS host. No subdomain or preload directive is included.

Serve HTML, the PDF, social image, sitemap, icons and robots.txt with revalidation. Apply one-year immutable caching only to hashed assets. Enable Brotli or gzip for HTML, CSS, JS, XML and SVG, and Vary on Accept-Encoding. Verify HTML, PDF, WOFF2, JavaScript and SVG MIME types and nosniff. Do not upload source maps. The local Vite preview demonstrates policy headers, not the host’s caching or redirect behavior.

## After deployment and rollback

- Check the canonical page returns 200, variants redirect once, and a nonexistent page returns 404 with a working home link. Inspect headers with `curl -I --compressed "$SITE_URL"`. Check an actual hashed asset separately. Validate the sitemap, social image, structured data and a deep link with #work.
- Exercise touch, keyboard, reduced motion, both themes, résumé download, email and profile destinations on physical devices. Repeat Lighthouse on the public URL. Check Search Console and field data when available. There is no tracking script in this build.
- Roll back by restoring the prior host artifact and its settings, then invalidate HTML and verify links. For a source recovery, export commit 2d4b1ba into an empty directory with `git archive 2d4b1ba | tar -x -C /path/to/empty-directory`. Rebuild there with npm ci and npm run build. The backup archive supplied with this audit contains that original source. Preserve current edits.
