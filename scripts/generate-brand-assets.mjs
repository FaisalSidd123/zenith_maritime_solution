import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC_DIR = path.resolve(__dirname, '../public')
const ABYSS = { r: 2, g: 26, b: 51, alpha: 1 } // #021A33
const ICON_ON_DARK = path.join(PUBLIC_DIR, 'zems-icon-on-dark.png')
const FULL_ON_DARK = path.join(PUBLIC_DIR, 'zems-logo-full-on-dark.png')

async function makeSquareIcon(size, paddingRatio, outFile) {
  const inner = Math.round(size * (1 - paddingRatio * 2))
  const resized = await sharp(ICON_ON_DARK)
    .resize({ width: inner, height: inner, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer()

  await sharp({
    create: { width: size, height: size, channels: 4, background: ABYSS },
  })
    .composite([{ input: resized, gravity: 'centre' }])
    .png()
    .toFile(path.join(PUBLIC_DIR, outFile))

  console.log(`Generated public/${outFile} (${size}x${size})`)
}

async function makeOgImage() {
  const width = 1200
  const height = 630

  const logoBuf = await sharp(FULL_ON_DARK)
    .resize({ width: 520, fit: 'inside' })
    .toBuffer()

  const gridSvg = Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="g" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#E5C16F" stroke-width="0.75" opacity="0.06"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)" />
      <rect x="48" y="48" width="${width - 96}" height="${height - 96}" fill="none" stroke="#C29438" stroke-opacity="0.28" stroke-width="1"/>
      <line x1="0" y1="${height - 4}" x2="${width}" y2="${height - 4}" stroke="#088CB3" stroke-width="4" />
      <text x="600" y="518" text-anchor="middle" fill="#E5C16F" font-family="Arial, sans-serif" font-size="18" font-weight="600" letter-spacing="4">ON DECK AND ON DATA</text>
      <text x="600" y="550" text-anchor="middle" fill="#B8C7D6" font-family="Arial, sans-serif" font-size="14" letter-spacing="2">MARINE SURVEYING · ASSURANCE · VOYAGE PERFORMANCE · UK</text>
    </svg>
  `)

  await sharp({
    create: { width, height, channels: 4, background: ABYSS },
  })
    .composite([
      { input: gridSvg, top: 0, left: 0 },
      { input: logoBuf, top: 105, left: Math.round((width - 520) / 2) },
    ])
    .png()
    .toFile(path.join(PUBLIC_DIR, 'og-zems.png'))

  console.log('Generated public/og-zems.png (1200x630)')
}

async function main() {
  await makeSquareIcon(32, 0.08, 'favicon-32.png')
  await makeSquareIcon(180, 0.12, 'apple-touch-icon.png')
  await makeSquareIcon(192, 0.14, 'icon-192.png')
  await makeSquareIcon(512, 0.14, 'icon-512.png')
  await makeOgImage()
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
