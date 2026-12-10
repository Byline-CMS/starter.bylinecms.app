import { expect, it } from 'vitest'

import { partByPath } from './parts'
import type { Part } from './types'

const part = (slug: string, content: unknown[] = [{ _id: '1', _type: 'richTextBlock' }]) =>
  ({ slug, content }) as unknown as Part

it('finds a part by path', () => {
  expect(partByPath([part('home-a'), part('home-b')], 'home-b')?.slug).toBe('home-b')
})

it('returns undefined for a missing part, a part with no blocks, or no list', () => {
  expect(partByPath([part('home-a')], 'home-x')).toBeUndefined()
  expect(partByPath([part('home-a', [])], 'home-a')).toBeUndefined()
  expect(partByPath(null, 'home-a')).toBeUndefined()
})
