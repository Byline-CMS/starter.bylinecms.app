/**
 * The site's primary navigation, shared by the main menu, the mobile menu and
 * the footer. `label` is a key in the `common` translations.
 */
export const primaryNavigation = [
  { label: 'Home', href: '/' },
  { label: 'Stories', href: '/stories' },
  { label: 'News', href: '/news' },
  { label: 'Team', href: '/team' },
  { label: 'About', href: '/about' },
] as const

/**
 * The footer's menu: three short columns. `heading` and each `label` are keys in the `common`
 * translations.
 */
export const footerNavigation = [
  {
    heading: 'Site',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Stories', href: '/stories' },
      { label: 'News', href: '/news' },
    ],
  },
  {
    heading: 'About',
    links: [
      { label: 'Team', href: '/team' },
      { label: 'About Us', href: '/about' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Terms of Use', href: '/legal/terms-of-use' },
      { label: 'Privacy Policy', href: '/legal/privacy-policy' },
      { label: 'Cookies', href: '/legal/cookies' },
    ],
  },
] as const

export type NavigationItem = (typeof primaryNavigation)[number]

/** Whether `href` is the current section: the home link only on the home page. */
export function isActivePath(pathWithoutLocale: string, href: string): boolean {
  if (href === '/') return pathWithoutLocale === '/'
  return pathWithoutLocale === href || pathWithoutLocale.startsWith(`${href}/`)
}

/** Whether a path, with its locale prefix already removed, is the home page. */
export function isHomePath(pathWithoutLocale: string): boolean {
  return pathWithoutLocale === '/' || pathWithoutLocale === ''
}
