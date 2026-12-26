import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { defaultDescription, pages } from '../data/pages'

function setMeta(selector, attributes) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value))
}

export default function PageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const [title, description] = pages[pathname] ?? ['Page Not Found — Sourav Goyal', defaultDescription]
    const configuredOrigin = import.meta.env.VITE_SITE_URL?.replace(/\/$/, '')
    const canonicalUrl = `${configuredOrigin || window.location.origin}${pathname}`

    document.title = title
    setMeta('meta[name="description"]', { name: 'description', content: description })
    setMeta('meta[property="og:title"]', { property: 'og:title', content: title })
    setMeta('meta[property="og:description"]', { property: 'og:description', content: description })
    setMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl })
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title })
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description })

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl
  }, [pathname])

  return null
}
