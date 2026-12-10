import type { Story } from '@/modules/content/types'

/**
 * The home page's stories: one lead and up to two more. The lead is the
 * featured story when there is one, otherwise the most recent.
 */
export function selectHomeStories(
  featured: Story | null,
  recent: Story[]
): { lead: Story | null; rest: Story[] } {
  const lead = featured ?? recent[0] ?? null
  if (lead == null) return { lead: null, rest: [] }
  return { lead, rest: recent.filter((story) => story.slug !== lead.slug).slice(0, 2) }
}
