import test from 'node:test'
import assert from 'node:assert/strict'
import { degree, hobbies, moreProjects, navLinks, projects, timeline } from '../src/data/content.js'
import { scenes } from '../src/data/scenes.js'
import { hobbyScenes } from '../src/data/hobbyScenes.js'

const activeRoutes = new Set(['about', 'skills', 'projects', 'journey', 'contact'])

test('navigation points only to unique active routes', () => {
  const destinations = navLinks.map(({ to }) => to)

  assert.equal(new Set(destinations).size, destinations.length)
  assert.deepEqual(new Set(destinations), activeRoutes)
  assert.equal(destinations.includes('poetry'), false)
  assert.equal(destinations.includes('blog'), false)
})

test('projects have stable unique IDs and usable metadata', () => {
  const ids = projects.map(({ id }) => String(id))

  assert.equal(new Set(ids).size, ids.length)
  for (const project of projects) {
    assert.ok(project.title.trim(), `Project ${project.id} needs a title`)
    assert.ok(project.desc.trim(), `Project ${project.id} needs a description`)
    assert.ok(project.tech.length > 0, `Project ${project.id} needs at least one technology`)

    for (const url of [project.link, project.github].filter(Boolean)) {
      assert.equal(new URL(url).protocol, 'https:', `${project.id} contains an insecure URL`)
    }
  }
})

test('smaller projects are complete and not repeated from the selected work', () => {
  const ids = [...projects, ...moreProjects].map(({ id }) => id)

  assert.equal(new Set(ids).size, ids.length)
  for (const project of moreProjects) {
    assert.ok(project.title.trim() && project.desc.trim(), `${project.id} needs a title and description`)
    assert.ok(!project.link || project.linkLabel?.trim(), `${project.id} needs a link label`)
    for (const url of [project.link, project.github].filter(Boolean)) assert.equal(new URL(url).protocol, 'https:')
  }
})

test('featured experience cards include concise summaries', () => {
  const featured = timeline.filter(({ featured }) => featured)

  assert.ok(featured.length > 0)
  for (const item of featured) {
    assert.ok(item.summary?.trim(), `${item.title} needs a featured summary`)
  }
})

test('every selected project has a homepage line and a scene', () => {
  for (const project of projects) {
    assert.ok(project.short?.trim(), `${project.id} needs a short description`)
    assert.ok(project.result?.trim(), `${project.id} needs a result`)
    assert.equal(typeof scenes[project.id], 'function', `${project.id} needs a scene`)
  }
})

test('every hobby has a scene and the degree chapters are in order', () => {
  for (const hobby of hobbies) assert.equal(typeof hobbyScenes[hobby.id], 'function', `${hobby.id} needs a scene`)

  const starts = degree.chapters.map(({ from }) => Date.parse(from))
  assert.equal(starts[0], Date.parse(degree.start))
  assert.deepEqual(starts, starts.toSorted((a, b) => a - b))
})
