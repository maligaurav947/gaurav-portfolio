import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch(
  process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] }
    : {},
)
try {
  for (const [name, latency, kbps] of [
    ['fast', 0, 40000],
    ['slow 4G', 150, 1600],
    ['slow 3G', 400, 400],
  ]) {
    const p = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
    })
    const client = await p.context().newCDPSession(p)
    await client.send('Network.enable')
    await client.send('Network.setCacheDisabled', { cacheDisabled: true })
    await client.send('Network.emulateNetworkConditions', {
      offline: false,
      latency,
      downloadThroughput: kbps * 125,
      uploadThroughput: kbps * 50,
    })
    await p.goto(process.env.URL || 'http://localhost:4190/', {
      waitUntil: 'commit',
    })
    if (name === 'slow 3G') await p.reload({ waitUntil: 'commit' })
    await p.waitForSelector('html.ready')
    await p.evaluate(() => document.fonts.ready)
    await p.waitForTimeout(300)
    const metrics = await p.evaluate(async () => {
      const nav = performance.getEntriesByType('navigation')[0]
      const timings = []
      let start = performance.now()
      await new Promise((resolve) => {
        function move(t) {
          timings.push(t)
          const elapsed = (t - start) / 1500
          scrollTo({
            top: Math.sin(Math.PI * Math.min(1, elapsed)) * innerHeight,
            behavior: 'instant',
          })
          if (elapsed < 1) requestAnimationFrame(move)
          else resolve()
        }
        requestAnimationFrame(move)
      })
      return {
        responseMs: Math.round(nav.responseStart),
        paints: performance
          .getEntriesByType('paint')
          .map((x) => [x.name, Math.round(x.startTime)]),
        framesPerSecond: Math.round(
          ((timings.length - 1) * 1000) / (timings.at(-1) - timings[0]),
        ),
      }
    })
    await p.tap('#theme')
    await p.waitForSelector('html.dark')
    assert(await p.locator('h1').isVisible())
    console.log(name, metrics)
    await p.close()
  }
} finally {
  await browser.close()
}
