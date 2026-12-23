import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE } from '../../content/site'

const RAW_SITE_URL = (import.meta.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')

/**
 * Updates per-route document title, meta description, canonical, og:url,
 * og:image and twitter:image using VITE_SITE_URL when configured.
 */
export function PageMeta({ title, description }) {
  const { pathname } = useLocation()

  useEffect(() => {
    const nextTitle = title || SITE.seo.defaultTitle
    document.title = nextTitle

    const desc = description || SITE.seo.defaultDescription
    const setMeta = (selector, attr, key, value) => {
      let el = document.querySelector(selector)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      el.setAttribute('content', value)
    }

    setMeta('meta[name="description"]', 'name', 'description', desc)
    setMeta('meta[property="og:title"]', 'property', 'og:title', nextTitle)
    setMeta('meta[property="og:description"]', 'property', 'og:description', desc)
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', nextTitle)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', desc)

    if (RAW_SITE_URL) {
      const canonicalUrl = `${RAW_SITE_URL}${pathname === '/' ? '/' : pathname}`
      const ogImageUrl = `${RAW_SITE_URL}/og-zems.png`
      let link = document.querySelector('link[rel="canonical"]')
      if (!link) {
        link = document.createElement('link')
        link.setAttribute('rel', 'canonical')
        document.head.appendChild(link)
      }
      link.setAttribute('href', canonicalUrl)
      setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
      setMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl)
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl)
    }
  }, [title, description, pathname])

  return null
}
