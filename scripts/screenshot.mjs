import { chromium } from 'playwright'
import { mkdirSync } from 'fs'

const OUT = '/tmp/kn-shots'
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()

// ─── Desktop ───────────────────────────────────────────────
const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await desktop.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await desktop.waitForTimeout(800)
await desktop.screenshot({ path: `${OUT}/desktop-full.png`, fullPage: true })

const sections = ['top', 'intro', 'airbnb', 'amenities', 'gallery', 'location', 'contact']
for (const id of sections) {
  await desktop.evaluate((s) => {
    document.querySelector(`#${s}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, id)
  await desktop.waitForTimeout(1600)
  await desktop.screenshot({ path: `${OUT}/desktop-${id}.png` })
}
await desktop.close()

// ─── Mobile (iPhone 14-ish: 390×844) ───────────────────────
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } })
await mobile.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await mobile.waitForTimeout(800)
await mobile.screenshot({ path: `${OUT}/mobile-full.png`, fullPage: true })

for (const id of sections) {
  await mobile.evaluate((s) => {
    document.querySelector(`#${s}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, id)
  await mobile.waitForTimeout(1600)
  await mobile.screenshot({ path: `${OUT}/mobile-${id}.png` })
}

// Mobile menu open state
await mobile.evaluate(() => window.scrollTo(0, 200))
await mobile.waitForTimeout(400)
await mobile.click('button[aria-label="Menu"]')
await mobile.waitForTimeout(500)
await mobile.screenshot({ path: `${OUT}/mobile-menu-open.png` })

await mobile.close()
await browser.close()
console.log('Screenshots saved to', OUT)
