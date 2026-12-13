import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { headers } from './policy.mjs'
import App from '../.render/App.js'
import { linkedin } from '../src/portfolio.js'

function write(file, content) {
  // Normalize void elements in the combined Vite and React HTML.
  if (file.endsWith('.html'))
    content = content
      .replace('<!doctype', '<!DOCTYPE')
      .replace(/<(meta|br|link)\b([^>]*)\/>/g, '<$1$2>')
      .replaceAll(' download=""', ' download')
      .replace(/[ \t]+$/gm, '')
  writeFileSync('dist/' + file, content)
}
const site = process.env.SITE_URL
if (
  site &&
  (!/^https:\/\/[a-z0-9.-]+\/[a-zA-Z0-9_/-]*$/.test(site) ||
    !site.endsWith('/') ||
    new URL(site).href !== site)
)
  throw Error('SITE_URL must be an HTTPS directory URL ending in /')
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: 'Gaurav Mali — Software Engineer', url: site },
    {
      '@type': 'Person',
      name: 'Gaurav Bhausaheb Mali',
      alternateName: 'Gaurav Mali',
      jobTitle: 'Software Engineer',
      url: site,
      sameAs: [linkedin, 'https://github.com/maligaurav947'],
      knowsAbout: ['React Native', 'TypeScript', 'Angular', '.NET', 'SQL'],
    },
  ],
}
const html = readFileSync('dist/index.html', 'utf8')
const fonts = readdirSync('dist/assets').filter((f) => f.endsWith('.woff2'))
const meta = `
${fonts.map((font) => `<link rel="preload" href="./assets/${font}" as="font" type="font/woff2" crossorigin>`).join('\n')}
<meta property="og:type" content="website">
<meta property="og:title" content="Gaurav Mali — Software Engineer">
<meta property="og:description" content="Mobile apps, shared UI components and reporting tools built in Mumbai.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Gaurav Mali — Software Engineer">
<meta name="twitter:description" content="Explore Gaurav’s React Native and web projects.">
${
  site
    ? `<link rel="canonical" href="${site}">
<meta property="og:url" content="${site}">
<meta property="og:image" content="${site}social.png">
<meta property="og:image:alt" content="Gaurav Mali’s mobile and web portfolio">
<meta name="twitter:image" content="${site}social.png">`
    : ''
}
<script type="application/ld+json">${JSON.stringify(schema)}</script>`
write(
  'index.html',
  html
    .replace('</head>', meta + '</head>')
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + renderToString(createElement(App)) + '</div>',
    ),
)
write(
  'robots.txt',
  'User-agent: *\nAllow: /\n' +
    (site ? 'Sitemap: ' + site + 'sitemap.xml\n' : ''),
)
if (site)
  write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}</loc></url></urlset>`,
  )
else
  console.warn(
    'Local build: set SITE_URL for canonical, absolute social URLs and sitemap.',
  )
write(
  '404.html',
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Gaurav Mali</title><style>body{font:1.25rem system-ui;padding:12vw;background:#e6ece4;color:#111e17}a{color:#243fe0}</style></head><body><main><h1>Page not found</h1><a href="${site || '/'}">Return to Gaurav Mali’s portfolio</a></main></body></html>`,
)
const path = site ? new URL(site).pathname : '/'
write(
  '_headers',
  '/*\n' +
    Object.entries(headers)
      .map(([k, v]) => '  ' + k + ': ' + v)
      .join('\n') +
    (site ? '\n  Strict-Transport-Security: max-age=31536000' : '') +
    '\n' +
    path +
    'assets/*\n  Cache-Control: public, max-age=31536000, immutable\n',
)
