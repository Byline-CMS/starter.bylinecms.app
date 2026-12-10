import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'

import { parse } from '@babel/parser'
import { expect, it } from 'vitest'

import { LAYER_ORDER } from '../src/ui/styles/layer-order'
import { auditCss, auditScopeRoots, hasBuiltLayerOrder } from './css-layer-audit'

const root = resolve(import.meta.dirname, '..')
function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    return entry.isDirectory() ? files(path) : [path]
  })
}

// Documented unlayered or important declarations (CSS layer contract §4). This
// site has none; an addition must be listed here with its reason.
const exceptions: Array<{ file: string; selector: string; property: string; kind: string }> = []

/**
 * Files layered where they are imported (`@import "./x.css" layer(components)`),
 * together with everything they import in turn: their rules land in that layer
 * although the files themselves contain no `@layer` block.
 */
function layeredByImport(cssFiles: string[]): Set<string> {
  const imports = (file: string) =>
    [...readFileSync(file, 'utf8').matchAll(/@import\s+["']([^"']+)["']([^;]*);/g)]
      .filter((match) => match[1].startsWith('.'))
      .map((match) => ({
        path: resolve(dirname(file), match[1]),
        layered: /\blayer\(/.test(match[2]),
      }))
  const layered = new Set<string>()
  const mark = (file: string) => {
    if (layered.has(file) || !existsSync(file)) return
    layered.add(file)
    for (const child of imports(file)) mark(child.path)
  }
  for (const file of cssFiles)
    for (const child of imports(file)) if (child.layered) mark(child.path)
  return layered
}

it('keeps every site CSS declaration, including tokens, in a named layer', () => {
  const cssFiles = ['src', 'byline']
    .flatMap((dir) => files(join(root, dir)))
    .filter((file) => file.endsWith('.css'))
  const viaImport = layeredByImport(cssFiles)
  const issues = cssFiles
    .filter((file) => !viaImport.has(file))
    .flatMap((file) =>
      auditCss(readFileSync(file, 'utf8')).map((issue) => ({
        ...issue,
        file: relative(root, file),
      }))
    )
  expect(
    issues.filter(
      (issue) =>
        !exceptions.some((exception) =>
          Object.entries(exception).every(
            ([key, value]) => issue[key as keyof typeof issue] === value
          )
        )
    )
  ).toEqual([])
  expect(issues).toHaveLength(exceptions.length)
})

// A scoped `.dark .x` or `:root { … }` silently never matches; see auditScopeRoots.
it('anchors scoped root and dark-theme selectors to :scope', () => {
  expect(
    ['src', 'byline']
      .flatMap((dir) => files(join(root, dir)))
      .filter((file) => file.endsWith('.css'))
      .flatMap((file) =>
        auditScopeRoots(readFileSync(file, 'utf8')).map(
          ({ line, selector }) => `${relative(root, file)}:${line} ${selector}`
        )
      )
  ).toEqual([])
})

it('does not reintroduce important utility modifiers in source strings', () => {
  const issues: string[] = []
  for (const file of ['src', 'byline']
    .flatMap((dir) => files(join(root, dir)))
    .filter((file) => /\.[jt]sx?$/.test(file))) {
    const ast = parse(readFileSync(file, 'utf8'), {
      sourceType: 'module',
      // Like tsc, parse JSX only in .jsx/.tsx; `<T>() =>` generics are valid in .ts.
      plugins: file.endsWith('x') ? ['typescript', 'jsx'] : ['typescript'],
    })
    function visit(node: unknown) {
      if (node == null || typeof node !== 'object') return
      const value = node as Record<string, unknown>
      const literal =
        value.type === 'StringLiteral'
          ? value.value
          : value.type === 'TemplateElement'
            ? (value.value as { raw: string }).raw
            : null
      if (typeof literal === 'string') {
        for (const token of literal.split(/\s+/)) {
          if (/^(?:[\w-]+:)*![\w[\]-]+$|^(?:[\w-]+:)*(?:[\w-]+-|\[)[\w[\]./%:-]+!$/.test(token))
            issues.push(`${relative(root, file)}: ${token}`)
        }
      }
      for (const child of Object.values(value)) {
        if (Array.isArray(child)) child.forEach(visit)
        else if (child && typeof child === 'object') visit(child)
      }
    }
    visit(ast)
  }
  expect(issues).toEqual([])
})

it.runIf(process.env.CSS_BUILD_CHECK === '1')(
  'reserves the complete layer order first in every production stylesheet',
  () => {
    const output = join(root, '.output/public')
    expect(existsSync(output), 'Run the production build first').toBe(true)
    const sheets = files(output).filter((file) => file.endsWith('.css'))
    expect(sheets.length).toBeGreaterThan(0)
    expect(
      sheets
        .filter((file) => !hasBuiltLayerOrder(readFileSync(file, 'utf8'), LAYER_ORDER))
        .map((file) => relative(output, file))
    ).toEqual([])
  }
)

// infonomic.io's two print-portal exceptions belong to admin screens this site
// does not have; here no source injects an important declaration.
it('injects no important styles from component source', () => {
  const found = files(join(root, 'src'))
    .filter((file) => /\.[jt]sx?$/.test(file))
    .filter((file) => readFileSync(file, 'utf8').includes('!important'))
    .map((file) => relative(root, file))
  expect(found).toEqual([])
})
