import { FeatureImage } from '../feature-image'
import type { Locale } from '@/i18n/i18n-config'
import type { Media, News, Page, Story } from '@/modules/content/types'

function isWithFeatureImage(object: any): object is Story | News {
  return object?.showFeatureImageAtTop != null
}

export function LayoutFeatureImage({ doc, lng }: { doc: Page | Story | News; lng: Locale }) {
  if (isWithFeatureImage(doc) && doc?.showFeatureImageAtTop === true) {
    const featureImage = doc.featureImage as Media
    if (featureImage != null) {
      return (
        <div className="mt-3">
          <FeatureImage bleed={true} media={featureImage} size="large" />
        </div>
      )
    }
    return null
  }
  return null
}
