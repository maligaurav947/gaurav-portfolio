import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFileSync, readdirSync, mkdirSync } from 'node:fs'
import { preview } from 'vite'
import { chromium, webkit, firefox } from 'playwright'
import { HtmlValidate } from 'html-validate'
import { parse } from 'css-tree'
const require = createRequire(import.meta.url)
const engine = process.env.ENGINE || 'chromium'
const browser = await { chromium, webkit, firefox }[engine].launch(
  engine === 'chromium' && process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] }
    : {},
)
const server = await preview({
  preview: { host: '127.0.0.1', port: 4278, strictPort: true },
})
const url = 'http://127.0.0.1:4278/'
const out = process.env.SHOTS
if (out) mkdirSync(out, { recursive: true })
let passed = 0,
  failed = 0
async function test(name, fn, options = {}, expectedFailures = false) {
  const p = await browser.newPage(options)
  const errors = []
  p.setDefaultTimeout(4500)
  p.on('pageerror', (e) => errors.push(e.message))
  if (!expectedFailures) {
    p.on('console', (msg) => {
      if (msg.type() === 'error' || msg.type() === 'warning')
        errors.push(msg.text())
    })
    p.on('requestfailed', (r) => errors.push(r.url()))
    p.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url())
    })
  }
  try {
    await fn(p)
    assert.deepEqual(errors, [])
    console.log('PASS', name)
    passed++
  } catch (e) {
    failed++
    console.error('FAIL', name, e.message.slice(0, 500), errors.slice(0, 2))
  } finally {
    await p.close()
  }
}
async function open(p, hash = '') {
  await p.goto(url + hash)
  await p.waitForSelector('html.ready')
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(100)
}
const wait = (p) => p.waitForTimeout(120)
async function layout(p) {
  const problems = await p.evaluate(() => {
    const bad = []
    if (document.documentElement.scrollWidth > innerWidth) bad.push('overflow')
    const nav = document.querySelector('nav').getBoundingClientRect()
    for (const el of document.querySelectorAll(
      'nav a,nav button,nav summary,.actions a,.actions button,.heroLinks a,.notes',
    )) {
      const r = el.getBoundingClientRect()
      if (r.width && (r.right > innerWidth + 1 || r.left < 0 || r.height < 43))
        bad.push(el.innerText)
    }
    const intro = document.querySelector('.intro').getBoundingClientRect()
    if (intro.top < nav.bottom - 1) bad.push('intro under nav')
    for (const el of document.querySelectorAll('.screen'))
      if (
        el.lastElementChild.offsetTop + el.lastElementChild.offsetHeight >
        541
      )
        bad.push('preview clipped')
    return bad
  })
  assert.deepEqual(problems, [])
}
const sizes = [
  [320, 568],
  [360, 740],
  [375, 812],
  [390, 844],
  [412, 915],
  [430, 932],
  [480, 854],
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1536, 864],
  [1920, 1080],
  [2560, 1440],
  [844, 390],
  [667, 375],
  [915, 412],
]
for (const [width, height] of sizes)
  await test(
    'layout ' + width + 'x' + height,
    async (p) => {
      await open(p)
      await layout(p)
      if (out && [390, 768, 1366, 1440, 2560, 844].includes(width))
        await p.screenshot({
          path: out + '/' + width + '.png',
          fullPage: width !== 844,
        })
      await p.evaluate(() =>
        scrollTo({
          top:
            document.querySelector('#home').offsetHeight -
            document.querySelector('.stage').clientHeight,
          behavior: 'instant',
        }),
      )
      await wait(p)
      assert(
        await p.evaluate(
          () =>
            Math.abs(
              new DOMMatrix(
                getComputedStyle(document.querySelector('#device')).transform,
              ).b,
            ) < 0.01,
        ),
      )
      await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
      await wait(p)
      assert(
        await p.evaluate(
          () =>
            Math.abs(
              new DOMMatrix(
                getComputedStyle(document.querySelector('#device')).transform,
              ).b,
            ) > 0.01,
        ),
      )
    },
    { viewport: { width, height }, hasTouch: width <= 915 },
  )
for (const zoom of [1.25, 1.5, 2])
  await test(
    'zoom equivalent ' + zoom,
    async (p) => {
      await open(p)
      for (const [w, h] of [
        [1280, 720],
        [1024, 768],
        [820, 1180],
      ]) {
        await p.setViewportSize({
          width: Math.floor(w / zoom),
          height: Math.floor(h / zoom),
        })
        await wait(p)
        await layout(p)
      }
    },
    { deviceScaleFactor: zoom },
  )
await test(
  'touch menu, rotation, dynamic height',
  async (p) => {
    await open(p)
    for (const [width, height] of [
      [390, 750],
      [390, 844],
      [844, 390],
      [390, 690],
    ]) {
      await p.setViewportSize({ width, height })
      await wait(p)
      await layout(p)
    }
    await p.tap('.mobileMenu summary')
    await p.tap('.mobileMenu a[href="#experience"]')
    await p.waitForURL('**/#experience')
    await p.waitForTimeout(1000)
    assert(
      await p.evaluate(
        () =>
          Math.abs(
            document.querySelector('#experience').getBoundingClientRect().top,
          ) < 60,
      ),
    )
  },
  { hasTouch: true, viewport: { width: 390, height: 844 } },
)
for (const width of [390, 1440])
  await test(
    'sticky previews, reverse and refresh ' + width,
    async (p) => {
      await open(p)
      for (const index of [0, 1, 2, 1]) {
        await p
          .locator('article')
          .nth(index)
          .evaluate((el) => {
            const r = el.getBoundingClientRect()
            scrollBy({
              top:
                r.top +
                r.height / 2 -
                innerHeight * (innerWidth >= 760 ? 0.5 : 0.72) -
                (innerWidth >= 760 ? 0 : 35),
              behavior: 'instant',
            })
          })
        await wait(p)
        assert(
          await p.evaluate(
            (i) =>
              ['.screen', 'article'].every((s) =>
                document.querySelectorAll(s)[i].classList.contains('active'),
              ),
            index,
          ),
        )
      }
      await p.reload()
      await p.waitForSelector('html.ready')
      await p.waitForTimeout(450)
      assert.equal(
        await p.locator('article.active > h3').innerText(),
        'Shared components',
      )
    },
    { viewport: { width, height: 844 } },
  )
for (const colorScheme of ['dark', 'light'])
  for (const width of [390, 1440])
    await test(
      'axe ' + colorScheme + ' ' + width,
      async (p) => {
        await open(p)
        await p.evaluate(
          readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8'),
        )
        const scan = async () =>
          assert.deepEqual(
            await p.evaluate(async () =>
              (await window.axe.run()).violations.map((x) => [
                x.id,
                x.nodes.map((n) => n.target),
              ]),
            ),
            [],
          )
        await scan()
        await p.locator('.notes').first().click()
        await scan()
        await p.keyboard.press('Escape')
      },
      { colorScheme, viewport: { width, height: 850 } },
    )
await test(
  'keyboard, navigation, history, reduced motion',
  async (p) => {
    await open(p)
    await p.keyboard.press('Tab')
    assert(
      await p.locator('.skip').evaluate((x) => x === document.activeElement),
    )
    await p.keyboard.press('Enter')
    await p.waitForURL('**/#main')
    for (const id of ['work', 'about', 'experience', 'contact', 'home']) {
      await p.click('nav a[href="#' + id + '"]')
      await p.waitForURL('**/#' + id)
    }
    await p.goBack()
    await p.waitForURL('**/#contact')
    await p.goForward()
    await p.waitForURL('**/#home')
    for (const link of await p.locator('.notes').all()) {
      await link.focus()
      await p.keyboard.press('Enter')
      await p.waitForSelector('dialog[open]')
      await p.keyboard.press('Escape')
      assert(await link.evaluate((x) => x === document.activeElement))
      await link.click()
      await p.click('dialog[open] button')
    }
    assert.equal(
      await p
        .locator('.strip')
        .evaluate((el) => getComputedStyle(el).animationName),
      'none',
    )
    await p.click('footer a')
  },
  { reducedMotion: 'reduce' },
)
await test('theme, marquee, rapid actions', async (p) => {
  await open(p)
  await p.click('.motion')
  await p.waitForSelector('.paused')
  await p.click('.motion')
  await p.click('#theme')
  await p.reload()
  await p.waitForSelector('html.dark')
  await p.locator('#theme').dblclick()
  await p.waitForSelector('html.dark')
})
await test('PDF download, mail and social destinations', async (p) => {
  await open(p, '#experience')
  const [file] = await Promise.all([
    p.waitForEvent('download'),
    p.click('.download'),
  ])
  assert.equal(
    readFileSync(await file.path())
      .subarray(0, 5)
      .toString(),
    '%PDF-',
  )
  assert.deepEqual(
    await p.locator('.socials a').evaluateAll((ls) => ls.map((l) => l.href)),
    [
      'https://github.com/maligaurav947',
      'https://www.linkedin.com/in/gaurav-mali-856b85342/',
    ],
  )
  assert.equal(
    await p.getAttribute('#email', 'href'),
    'mailto:gmali2809@gmail.com',
  )
  assert(
    await p.evaluate(() =>
      [...document.links].every(
        (a) =>
          a.getAttribute('href') &&
          (!a.hash || document.getElementById(a.hash.slice(1))),
      ),
    ),
  )
})
await test('copy failure', async (p) => {
  await p.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', { value: undefined }),
  )
  await open(p)
  await p.click('#copy')
  await p.waitForSelector('output:text("Copy unavailable")')
})
if (engine === 'chromium')
  await test('clipboard', async (p) => {
    await p.context().grantPermissions(['clipboard-read', 'clipboard-write'])
    await open(p)
    await p.click('#copy')
    await p.waitForSelector('output:text("Email copied")')
    assert.equal(
      await p.evaluate(() => navigator.clipboard.readText()),
      'gmali2809@gmail.com',
    )
  })
await test(
  'no JS',
  async (p) => {
    await p.goto(url + '#about')
    assert.match(await p.innerText('main'), /Gaurav Bhausaheb Mali/)
    assert(await p.locator('.staticNotes').first().isVisible())
    assert(await p.locator('.download').isVisible())
  },
  { javaScriptEnabled: false },
)
await test(
  'blocked JS, fonts and images',
  async (p) => {
    await p.route(/\.(woff2|js|png|svg)$/, (route) => route.abort('timedout'))
    await p.goto(url)
    assert(await p.locator('h1').isVisible())
    assert(await p.locator('#email').isVisible())
    assert.equal(await p.locator('article').count(), 3)
  },
  {},
  true,
)
await test('offline after load', async (p) => {
  await open(p)
  await p.context().setOffline(true)
  await p.locator('.notes').first().click()
  await p.waitForSelector('dialog[open]')
  await p.context().setOffline(false)
})
await test('headers, metadata, assets, 404', async (p) => {
  const res = await p.request.get(url)
  assert.match(
    res.headers()['content-security-policy'],
    /frame-ancestors 'none'/,
  )
  assert.equal((await p.request.get(url + 'missing')).status(), 404)
  for (const asset of [
    'robots.txt',
    '404.html',
    'social.png',
    'gm.svg',
    'apple-touch-icon.png',
    'gaurav-mali.pdf',
  ])
    assert.equal((await p.request.get(url + asset)).status(), 200)
  await open(p)
  assert.equal(await p.locator('h1').count(), 1)
  assert.equal(
    JSON.parse(
      await p.locator('script[type="application/ld+json"]').textContent(),
    )['@graph'].length,
    2,
  )
})
await test('HTML and CSS syntax', async () => {
  const validator = new HtmlValidate({ extends: ['html-validate:recommended'] })
  for (const file of ['dist/index.html', 'dist/404.html']) {
    const result = await validator.validateString(readFileSync(file, 'utf8'))
    assert(
      result.valid,
      JSON.stringify(result.results[0]?.messages.slice(0, 2)),
    )
  }
  for (const file of readdirSync('dist/assets').filter((n) =>
    n.endsWith('.css'),
  ))
    parse(readFileSync('dist/assets/' + file, 'utf8'), {
      onParseError(e) {
        throw e
      },
    })
})
console.log({ passed, failed })
await browser.close()
await server.close()
if (failed) process.exitCode = 1
