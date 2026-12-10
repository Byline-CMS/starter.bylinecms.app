import type { Part } from './types'

/**
 * The part a page places at one spot, by its path. A part with no blocks counts
 * as missing, so a page can simply not render that spot.
 */
export function partByPath(parts: Part[] | null | undefined, path: string): Part | undefined {
  const part = parts?.find((item) => item.slug === path)
  return part?.content?.length ? part : undefined
}
