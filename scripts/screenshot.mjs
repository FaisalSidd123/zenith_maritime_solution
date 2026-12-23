import { spawn } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const PORT = 4173
const BASE_URL = `http://127.0.0.1:${PORT}`
const OUT_DIR = path.resolve('screenshots')
const ROUTES = [
  { name: 'home', path: '/' },
  { name: 'about', path: '/about' },
  { name: 'services', path: '/services' },
  { name: 'div1', path: '/services/surveying-inspection' },
  { name: 'div2', path: '/services/assurance-vetting' },
  { name: 'div3', path: '/services/voyage-performance' },
  { name: 'contact', path: '/contact' },
  { name: '404', path: '/off-course-check' },
]

function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now()
  return new Promise((resolve, reject) => {
    const ping = async () => {
      try {
        const res = await fetch(url)
        if (res.ok) return resolve()
      } catch {
        // retry
      }
      if (Date.now() - start > timeoutMs) {
        return reject(new Error(`Timed out waiting for ${url}`))
      }
      setTimeout(ping, 250)
    }
    ping()
  })
}

async function launchBrowser() {
  const attempts = [
    { label: 'system chrome', opts: { channel: 'chrome', headless: true } },
    { label: 'system msedge', opts: { channel: 'msedge', headless: true } },
    { label: 'playwright chromium', opts: { headless: true } },
  ]
  let lastErr
  for (const attempt of attempts) {
    try {
      const browser = await chromium.launch(attempt.opts)
      console.log(`Launched browser via ${attempt.label}`)
      return browser
    } catch (err) {
      lastErr = err
    }
  }
  throw lastErr
}

async function main() {
  if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true })
  const viteBin = path.resolve('node_modules', 'vite', 'bin', 'vite.js')
  const server = spawn(
    process.execPath,
    [viteBin, 'preview', '--port', String(PORT), '--strictPort', '--host', '127.0.0.1'],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  )

  try {
    await waitForServer(BASE_URL)
    const browser = await launchBrowser()

    try {
      for (const vp of [
        { name: '1440', width: 1440, height: 900 },
        { name: '390', width: 390, height: 844 },
      ]) {
        const ctx = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          reducedMotion: 'reduce',
        })
        const page = await ctx.newPage()
        const errors = []
        const loadedFonts = new Set()
        page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
        page.on('pageerror', (e) => errors.push(e.message))
        page.on('response', (res) => {
          if (/\.woff2?$/i.test(res.url())) loadedFonts.add(path.basename(res.url()).split('-')[0])
        })

        for (const r of ROUTES) {
          await page.goto(`${BASE_URL}${r.path}`, { waitUntil: 'networkidle' })
          await page.evaluate(() => document.fonts?.ready)
          await page.waitForTimeout(180)

          const check = await page.evaluate(() => {
            const text = document.body.innerText
            return {
              overflow: document.documentElement.scrollWidth - window.innerWidth,
              hasWp: /\bWP\s?0\d\b/.test(text),
              hasCoords: /51°30|000°07|HDG/i.test(text),
              hasPending: /photo pending/i.test(text),
              hasBrackets: /\[\[|\]\]/.test(text),
              h1Count: document.querySelectorAll('h1').length,
            }
          })

          const flags = []
          if (check.overflow > 1) flags.push(`OVERFLOW=${check.overflow}px`)
          if (check.hasWp) flags.push('WP_LABEL')
          if (check.hasCoords) flags.push('COORDS')
          if (check.hasPending) flags.push('PHOTO_PENDING')
          if (check.hasBrackets) flags.push('BRACKETS')
          if (check.h1Count !== 1) flags.push(`H1=${check.h1Count}`)
          if (flags.length) console.warn(`[WARN] ${r.name} (${vp.name}): ${flags.join(', ')}`)

          if (r.name === 'home' || r.name === 'services') {
            await page.screenshot({
              path: path.join(OUT_DIR, `r1-${r.name}-${vp.name}.png`),
              fullPage: true,
            })
          }
        }

        console.log(`[FONTS LOADED ${vp.name}]`, Array.from(loadedFonts).sort().join(', '))
        console.log(errors.length ? `[ERRORS ${vp.name}]: ${errors.join('; ')}` : `[OK] All 8 routes clean at ${vp.name}px (zero errors)`)
        await ctx.close()
      }
    } finally {
      await browser.close()
    }
  } finally {
    server.kill('SIGTERM')
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
