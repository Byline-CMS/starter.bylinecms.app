import { AvailableLanguages } from '@/i18n/components/available-languages'
import type { Locale } from '@/i18n/i18n-config'
import type { Page, Story } from '@/modules/content/types'

function isWithOptions(object: unknown): object is Page | Story {
  return (object as { options?: unknown } | null)?.options != null
}

export function LayoutAvailableLanguages({
  doc,
  lng: _lng,
}: {
  doc: { availableLocales?: readonly string[] } & Partial<Page | Story>
  lng: Locale
}) {
  if (isWithOptions(doc) && doc.options?.showAvailableLanguages === false) return null
  return <AvailableLanguages className="mt-2 mb-5" advertisedLocales={doc.availableLocales ?? []} />
}
