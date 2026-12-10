import { expect, it } from 'vitest'

import type { RequireRenderer } from './render-blocks'

// A known block type is accepted.
type _Known = RequireRenderer<'bannerBlock' | 'recentNewsBlock'>

// A schema block with no renderer must be a type error. If `RequireRenderer` ever stops
// rejecting it, `tsc` reports this directive as unused and the typecheck fails.
// @ts-expect-error: 'futureBlock' has no registered renderer.
type _Unknown = RequireRenderer<'bannerBlock' | 'futureBlock'>

it('is checked by tsc; see the directive above', () => {
  const _types: [_Known?, _Unknown?] = []
  expect(_types).toEqual([])
})
