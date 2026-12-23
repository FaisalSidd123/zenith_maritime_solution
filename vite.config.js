import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const ROOT_DIR = fileURLToPath(new URL('.', import.meta.url))

const SITEMAP_ROUTES = [
  { path: '/', priority: '1.0' },
  { path: '/about', priority: '0.8' },
  { path: '/services', priority: '0.9' },
  { path: '/services/surveying-inspection', priority: '0.9' },
  { path: '/services/assurance-vetting', priority: '0.9' },
  { path: '/services/voyage-performance', priority: '0.9' },
  { path: '/contact', priority: '0.8' },
]

function zemsSeoPlugin(env) {
  const rawUrl = (env.VITE_SITE_URL || '').trim()
  const siteUrl = rawUrl ? rawUrl.replace(/\/+$/, '') : ''
  const allowIndexing = env.VITE_ALLOW_INDEXING === 'true'

  return {
    name: 'zems-seo-plugin',
    buildStart() {
      if (!siteUrl) {
        console.warn(
          '\n[zems-seo] WARNING: VITE_SITE_URL is not set. Canonical, og:url, absolute og:image/twitter:image, JSON-LD url and sitemap.xml will omit the domain.\n'
        )
      }
      if (!allowIndexing) {
        console.info(
          '[zems-seo] VITE_ALLOW_INDEXING is not "true" — emitting noindex, nofollow and robots.txt Disallow: /.'
        )
      }
    },
    transformIndexHtml(html) {
      let out = html
      const ogImage = siteUrl ? `${siteUrl}/og-zems.png` : '/og-zems.png'

      // Replace og:image and twitter:image with absolute URL when VITE_SITE_URL is set
      out = out.replace(
        /<meta property="og:image" content="[^"]*"\s*\/?>/,
        `<meta property="og:image" content="${ogImage}" />`
      )
      out = out.replace(
        /<meta name="twitter:image" content="[^"]*"\s*\/?>/,
        `<meta name="twitter:image" content="${ogImage}" />`
      )

      // Inject canonical, og:url, and robots tag
      const extraTags = []
      if (!allowIndexing) {
        extraTags.push('    <meta name="robots" content="noindex, nofollow" />')
      }
      if (siteUrl) {
        extraTags.push(`    <link rel="canonical" href="${siteUrl}/" />`)
        extraTags.push(`    <meta property="og:url" content="${siteUrl}/" />`)
      }
      if (extraTags.length) {
        out = out.replace('</head>', `${extraTags.join('\n')}\n  </head>`)
      }

      // Inject url into JSON-LD ProfessionalService when VITE_SITE_URL is set
      if (siteUrl) {
        out = out.replace(
          '"@type": "ProfessionalService",',
          `"@type": "ProfessionalService",\n        "url": "${siteUrl}",`
        )
      }

      return out
    },
    generateBundle() {
      const robotsLines = ['User-agent: *', allowIndexing ? 'Allow: /' : 'Disallow: /']
      if (siteUrl) {
        robotsLines.push('', `Sitemap: ${siteUrl}/sitemap.xml`)
      }
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `${robotsLines.join('\n')}\n`,
      })

      if (siteUrl) {
        const urls = SITEMAP_ROUTES.map(
          (r) =>
            `  <url>\n    <loc>${siteUrl}${r.path}</loc>\n    <priority>${r.priority}</priority>\n  </url>`
        ).join('\n')
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: xml,
        })
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ROOT_DIR, 'VITE_')
  return {
    devtools: {
      apply: 'serve',
    },
    plugins: [tailwindcss(), react(), zemsSeoPlugin(env)],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('react') || id.includes('react-router')) return 'vendor-react'
              if (id.includes('gsap') || id.includes('lenis') || id.includes('split-type')) return 'vendor-gsap'
              if (id.includes('framer-motion')) return 'vendor-motion'
              if (id.includes('lucide-react')) return 'vendor-icons'
            }
            return undefined
          },
        },
      },
    },
  }
})
