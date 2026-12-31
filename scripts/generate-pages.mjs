import { readFile, writeFile } from 'node:fs/promises'
import { pages } from '../src/data/pages.js'

// Writes dist/about.html and so on, so that static hosts answer direct visits
// with a real page (and its own preview text) instead of the 404 fallback.

const dist = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', dist), 'utf8')
const origin = (process.env.VITE_SITE_URL || process.env.SITE_URL || '').replace(/\/$/, '')

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html has nothing matching ${pattern}`)
  return html.replace(pattern, () => value)
}

for (const [route, [title, description]] of Object.entries(pages)) {
  let html = replaceOnce(template, /<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
  for (const [key, value] of [
    ['name="description"', description],
    ['property="og:title"', title],
    ['property="og:description"', description],
    ['name="twitter:title"', title],
    ['name="twitter:description"', description],
  ]) {
    html = replaceOnce(html, new RegExp(`<meta ${key} content="[^"]*"`), `<meta ${key} content="${escape(value)}"`)
  }
  if (origin) {
    const url = escape(`${origin}${route}`)
    html = replaceOnce(html, /<\/head>/, `  <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />\n    <meta property="og:image" content="${escape(origin)}/og.png" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n    <meta property="og:image:alt" content="Sourav Goyal, software engineer and computer science student" />\n  </head>`)
  }
  await writeFile(new URL(route === '/' ? 'index.html' : `${route.slice(1)}.html`, dist), html)
}

console.log(`Generated ${Object.keys(pages).length} pages`)
