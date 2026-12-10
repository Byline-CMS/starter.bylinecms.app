import { expect, it } from 'vitest'

import { hasSocialLinks } from './social-links'

it('is false without settings or with only empty links', () => {
  expect(hasSocialLinks(undefined)).toBe(false)
  expect(hasSocialLinks(null)).toBe(false)
  expect(hasSocialLinks({})).toBe(false)
  expect(hasSocialLinks({ facebook: '', x: '  ' })).toBe(false)
})

it('is true when one shown network has a link', () => {
  expect(hasSocialLinks({ youtube: 'https://youtube.com/@example' })).toBe(true)
})

it('ignores a network the footer does not show', () => {
  expect(hasSocialLinks({ bluesky: 'https://bsky.app/profile/example' })).toBe(false)
})
