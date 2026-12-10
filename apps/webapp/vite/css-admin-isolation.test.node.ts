import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

import postcss from 'postcss'
import { expect, it } from 'vitest'

/**
 * Site CSS in `components` reaches the Byline admin, which loads the same stylesheet (CSS layer
 * contract section 3). The admin puts each field's name on it as a class, so `.title` here would
 * colour every Title field. Rules that collide belong in `overrides`, inside the CMS exclusion.
 */
const root = resolve(import.meta.dirname, '..')

/** app.css and everything it imports: the site's global sheets, without CSS modules. */
function siteSheets(file: string): string[] {
  const css = readFileSync(file, 'utf8')
  const imports = [...css.matchAll(/@import\s+["'](\.[^"']+)["']/g)].map((match) =>
    resolve(dirname(file), match[1] as string)
  )
  return [file, ...imports.flatMap(siteSheets)]
}

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return entry.name === 'scripts' ? [] : sources(path)
    return /\.tsx?$/.test(entry.name) ? [path] : []
  })
}

const fieldNames = new Set(
  sources(join(root, 'byline')).flatMap((file) =>
    [...readFileSync(file, 'utf8').matchAll(/\bname:\s*'([A-Za-z][\w-]*)'/g)].map(
      (match) => match[1] as string
    )
  )
)

const selectors = siteSheets(join(root, 'src/ui/styles/app.css')).flatMap((file) => {
  const found: Array<{ selector: string; file: string }> = []
  postcss.parse(readFileSync(file, 'utf8')).walkRules((rule) => {
    const parent = rule.parent
    if (parent?.type === 'atrule' && /keyframes/i.test((parent as postcss.AtRule).name)) return
    for (const selector of rule.selectors)
      found.push({ selector, file: file.slice(root.length + 1) })
  })
  return found
})

it('reads the schemas and the site sheets', () => {
  expect(fieldNames.has('title')).toBe(true)
  expect(selectors.length).toBeGreaterThan(50)
})

/**
 * True when a selector can match in the admin: its leading compound, ignoring `.dark`, names a
 * field. `.page-layout .content` needs a parent the admin never renders, so it is safe.
 */
function leadsWithField(selector: string): boolean {
  const compounds = selector.trim().split(/\s*[\s>+~]\s*/)
  const leading = compounds[0] === '.dark' ? compounds[1] : compounds[0]
  return [...(leading ?? '').matchAll(/\.([A-Za-z][\w-]*)/g)].some((match) =>
    fieldNames.has(match[1] as string)
  )
}

it('recognises a colliding selector', () => {
  for (const selector of ['.title', '.title:is(.dark *)', '.dark .title', '.title p'])
    expect(leadsWithField(selector)).toBe(true)
  for (const selector of ['.page-layout--two-columns .title', '.site-header'])
    expect(leadsWithField(selector)).toBe(false)
})

it('does not style a Byline field through a site class', () => {
  expect(selectors.filter(({ selector }) => leadsWithField(selector))).toEqual([])
})

it('does not style the document or bare elements outside the CMS exclusion', () => {
  const broad = selectors.filter(({ selector }) =>
    /^(:root|html|body|\*|a|button|input|select|textarea|h[1-6]|p|ul|ol|li|table|img|label)(?![\w-])/.test(
      selector.trim()
    )
  )
  expect(broad).toEqual([])
})
