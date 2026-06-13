import { chromium } from 'playwright'
import { mkdirSync } from 'fs'

const OUT = '/tmp/kn-shots'
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(800)

// Full page
await page.screenshot({ path: `${OUT}/desktop-full.png`, fullPage: true })

// Section-by-section viewport shots
const sections = ['top', 'intro', 'amenities', 'gallery', 'location', 'contact']
for (const id of sections) {
  await page.evaluate((s) => {
    const el = document.querySelector(`#${s}`)
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, id)
  await page.waitForTimeout(400)
  await page.screenshot({ path: `${OUT}/desktop-${id}.png` })
}

// Mobile
await page.setViewportSize({ width: 390, height: 844 })
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
await page.screenshot({ path: `${OUT}/mobile-full.png`, fullPage: true })

await browser.close()
console.log('Screenshots saved to', OUT)
