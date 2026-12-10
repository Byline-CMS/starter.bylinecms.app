import { SocialShare } from '../social-share'
import type { News, Page, Story } from '@/modules/content/types'

function isWithOptions(object: any): object is Page | Story {
  return object?.options != null
}

export function LayoutSocialShare({ doc }: { doc: Page | Story | News }) {
  if (isWithOptions(doc) && doc?.options?.showSocialShare === false) {
    return null
  }
  // The margin keeps the button clear of the block below, whose background would otherwise
  // cover the bottom of the ring drawn around the button while it is pressed or focused.
  return <SocialShare title={doc.title ?? ''} className="mb-3" />
}
