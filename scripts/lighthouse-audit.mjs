import { spawn, spawnSync } from 'node:child_process'
import { mkdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

const PORT = 4174
const BASE_URL = `http://127.0.0.1:${PORT}`
const OUT_DIR = path.resolve('screenshots/lighthouse')
const URLS = [
  { name: 'home', path: '/' },
  { name: 'div2', path: '/services/assurance-vetting' },
  { name: 'contact', path: '/contact' },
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

async function main() {
  mkdirSync(OUT_DIR, { recursive: true })
  const viteBin = path.resolve('node_modules', 'vite', 'bin', 'vite.js')
  const server = spawn(
    process.execPath,
    [viteBin, 'preview', '--port', String(PORT), '--strictPort', '--host', '127.0.0.1'],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  )

  try {
    await waitForServer(BASE_URL)
    for (const item of URLS) {
      const outPath = path.join(OUT_DIR, `${item.name}.json`)
      const url = `${BASE_URL}${item.path}`
      console.log(`Running Lighthouse mobile on ${url}...`)
      const res = spawnSync(
        process.platform === 'win32' ? 'npx.cmd' : 'npx',
        [
          '--yes',
          'lighthouse',
          url,
          '--output=json',
          `--output-path=${outPath}`,
          '--only-categories=performance,accessibility,best-practices,seo',
          '--chrome-flags=--headless=new --no-sandbox',
          '--quiet',
        ],
        { stdio: 'inherit', shell: process.platform === 'win32' }
      )
      if (res.status !== 0) {
        console.error(`[WARN] Lighthouse exited with ${res.status} for ${item.name}`)
        continue
      }
      const report = JSON.parse(readFileSync(outPath, 'utf8'))
      const scores = Object.fromEntries(
        Object.entries(report.categories).map(([k, v]) => [k, Math.round((v.score || 0) * 100)])
      )
      console.log(`[LIGHTHOUSE ${item.name}]`, scores)
      const failing = Object.values(report.audits)
        .filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'manual')
        .slice(0, 8)
        .map((a) => `  - ${a.id}: ${a.title} (${Math.round(a.score * 100)})`)
      if (failing.length) console.log(failing.join('\n'))
    }
  } finally {
    server.kill('SIGTERM')
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
