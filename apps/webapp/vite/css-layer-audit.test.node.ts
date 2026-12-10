import postcss from 'postcss'
import { describe, expect, it } from 'vitest'

import { LAYER_ORDER } from '../src/ui/styles/layer-order'
import { auditCss, auditScopeRoots, hasBuiltLayerOrder, hasLayerPrelude } from './css-layer-audit'
import { layerOrder } from './layer-order'

describe('CSS layer audit', () => {
  it('finds declarations and custom properties through scopes, conditions and nesting', () => {
    const issues = auditCss(
      '@scope (.site) { @media (width > 1px) { .a { --brand: red; & b { color: red; } @supports (display: grid) { display: grid; } } } }'
    )
    expect(issues.map((issue) => issue.property)).toEqual(['--brand', 'color', 'display'])
  })

  it('accepts named layers but still reports important declarations', () => {
    expect(
      auditCss(
        '@layer components { @scope (.site) { .a { color: red; & b { margin: 0 !important; } } } }'
      )
    ).toEqual([expect.objectContaining({ selector: '& b', property: 'margin', kind: 'important' })])
    expect(auditCss('@layer { .a { color: red; } }')).toHaveLength(1)
  })

  it('distinguishes descriptors, animation frames and Tailwind directives from style rules', () => {
    expect(
      auditCss(
        '@font-face { font-family: x; src: url(x); } @property --x { syntax: "<color>"; inherits: true; initial-value: red; } @keyframes x { from { opacity: 0; } to { opacity: 1; } } @theme { --color-brand: red; } @utility sample { color: red; }'
      )
    ).toEqual([])
    expect(auditCss('@layer components; .a { color: red; }')).toHaveLength(1)
  })

  it('requires the complete prelude ahead of every other rule', async () => {
    expect(hasLayerPrelude(`/* header */ ${LAYER_ORDER} .a { color: red; }`, LAYER_ORDER)).toBe(
      true
    )
    expect(hasLayerPrelude(`@layer utilities; ${LAYER_ORDER}`, LAYER_ORDER)).toBe(false)
    expect(
      hasLayerPrelude(`@layer components { .a { color: red; } } ${LAYER_ORDER}`, LAYER_ORDER)
    ).toBe(false)
    const result = await postcss([layerOrder()]).process(
      '@layer byline-components { .a { color: red; } }',
      { from: undefined }
    )
    expect(hasLayerPrelude(result.css, LAYER_ORDER)).toBe(true)
  })

  it('reports scoped selectors that start at the root element', () => {
    const selectors = (css: string) => auditScopeRoots(css).map((issue) => issue.selector)
    expect(
      selectors(
        '@scope (:root) { :root { --a: 1; } html { --b: 1; } .dark { --c: 1; } .dark .x, .y { color: red; } :root.dark .z { color: red; } }'
      )
    ).toEqual([':root', 'html', '.dark', '.dark .x', ':root.dark .z'])
    expect(
      selectors(
        '@scope (:root) { :scope { --a: 1; } :scope.dark .x { color: red; } .x:is(.dark *) { color: red; } .dark-mode { color: red; } .x { .dark & { color: red; } } }'
      )
    ).toEqual([])
    expect(selectors(':root { --a: 1; } .dark .x { color: red; }')).toEqual([])
  })
})

it('accepts minified layer blocks only when first appearances preserve the entire contract', () => {
  const names = LAYER_ORDER.replace(/^@layer\s+/, '')
    .replace(/;$/, '')
    .split(',')
    .map((name) => name.trim())
  const minified = names.map((name) => `@layer ${name}{.x{color:red}}`).join('')
  expect(hasBuiltLayerOrder(minified, LAYER_ORDER)).toBe(true)
  expect(hasBuiltLayerOrder(`@layer overrides;${minified}`, LAYER_ORDER)).toBe(false)
  expect(hasBuiltLayerOrder('@layer base, utilities;', LAYER_ORDER)).toBe(false)
})

it('checks @apply where it is written and accepts @utility generation', () => {
  expect(auditCss('.x { @apply p-0; }')).toEqual([
    expect.objectContaining({ selector: '.x', property: '@apply', kind: 'unlayered' }),
  ])
  expect(auditCss('@layer components { .x { @apply p-0; } } @utility x { @apply p-0; }')).toEqual(
    []
  )
})
