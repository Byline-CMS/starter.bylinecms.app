/** The networks `SocialBottom` draws an icon for. */
export const SHOWN_NETWORKS = ['facebook', 'instagram', 'youtube', 'x', 'linkedin'] as const

/** Whether Site settings hold a link for at least one network the footer shows. */
export function hasSocialLinks(
  socialMedia: Partial<Record<string, string | null>> | null | undefined
): boolean {
  return SHOWN_NETWORKS.some((network) => Boolean(socialMedia?.[network]?.trim()))
}
