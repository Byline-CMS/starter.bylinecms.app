/** The namespace the home page reads its parts from. */
export const HOME_NAMESPACE = 'home'

/** The path of the part each home page slot shows. A slot with no published part is hidden. */
export const HOME_PARTS = {
  gallery: 'home-gallery',
  about: 'home-about',
  promotion: 'home-promotion',
} as const
