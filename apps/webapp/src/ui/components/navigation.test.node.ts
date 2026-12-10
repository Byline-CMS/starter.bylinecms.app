import { describe, expect, it } from 'vitest'

import { isActivePath, isHomePath } from './navigation'

describe('isActivePath', () => {
  it('marks home only on the home page', () => {
    expect(isActivePath('/', '/')).toBe(true)
    expect(isActivePath('/news', '/')).toBe(false)
  })

  it('marks a section and the pages under it, not a lookalike prefix', () => {
    expect(isActivePath('/news', '/news')).toBe(true)
    expect(isActivePath('/news/launch', '/news')).toBe(true)
    expect(isActivePath('/newsletter', '/news')).toBe(false)
  })
})

describe('isHomePath', () => {
  it('is true for the home page only', () => {
    expect(isHomePath('/')).toBe(true)
    expect(isHomePath('')).toBe(true)
    expect(isHomePath('/stories')).toBe(false)
    expect(isHomePath('/a')).toBe(false)
  })

  it('expects the locale to be stripped first', () => {
    expect(isHomePath('/th')).toBe(false)
  })
})

import { footerNavigation } from './navigation'

it('groups the footer menu into Site, About and Legal', () => {
  expect(footerNavigation.map((group) => group.heading)).toEqual(['Site', 'About', 'Legal'])
  const links = (heading: string) =>
    footerNavigation.find((group) => group.heading === heading)?.links.map((link) => link.label)
  expect(links('Site')).toEqual(['Home', 'Stories', 'News'])
  expect(links('About')).toEqual(['Team', 'About Us'])
  expect(links('Legal')).toEqual(['Terms of Use', 'Privacy Policy', 'Cookies'])
})
