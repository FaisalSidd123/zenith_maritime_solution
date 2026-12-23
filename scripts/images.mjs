import { readdirSync, existsSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const PHOTOS_DIR = path.resolve('src/assets/photos')
const WIDTHS = [800, 1400, 2400]
const QUALITY = 78

async function run() {
  if (!existsSync(PHOTOS_DIR)) {
    console.log(`[images] Directory not found: ${PHOTOS_DIR}`)
    return
  }

  const files = readdirSync(PHOTOS_DIR).filter((file) =>
    /-source\.(jpe?g|png)$/i.test(file)
  )

  if (!files.length) {
    console.log('[images] No *-source.{jpg,jpeg,png} files found.')
    return
  }

  for (const file of files) {
    const inputPath = path.join(PHOTOS_DIR, file)
    const baseName = file.replace(/-source\.(jpe?g|png)$/i, '')
    const meta = await sharp(inputPath).metadata()
    console.log(`[images] Processing ${file} (${meta.width}x${meta.height})`)

    for (const width of WIDTHS) {
      const outputName = `${baseName}-${width}.webp`
      const outputPath = path.join(PHOTOS_DIR, outputName)
      await sharp(inputPath)
        .resize({ width, withoutEnlargement: false })
        .webp({ quality: QUALITY, effort: 4 })
        .toFile(outputPath)
      console.log(`  -> ${outputName}`)
    }
  }

  console.log(`[images] Done (${files.length} source image(s) processed).`)
}

run().catch((err) => {
  console.error('[images] Error:', err)
  process.exit(1)
})
