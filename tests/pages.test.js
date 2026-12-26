import test from 'node:test'
import assert from 'node:assert/strict'
import { navLinks } from '../src/data/content.js'
import { pages } from '../src/data/pages.js'

test('every linked route has its own page title and description', () => {
  assert.deepEqual(new Set(Object.keys(pages)), new Set(['/', ...navLinks.map(({ to }) => `/${to}`)]))

  const titles = Object.values(pages).map(([title]) => title)
  assert.equal(new Set(titles).size, titles.length)
  for (const [title, description] of Object.values(pages)) assert.ok(title && description)
})
