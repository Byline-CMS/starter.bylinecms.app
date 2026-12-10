/**
 * The button style for a banner link. An editor's choice of Primary or Secondary decides it;
 * left at Default, the first link is the call to action and the others are quieter.
 */
export function bannerLinkClass(appearance: string | null | undefined, index: number): string {
  const primary = appearance === 'primary' || (appearance !== 'secondary' && index === 0)
  return primary ? 'site-button-blaze' : 'site-button-outline-light'
}
