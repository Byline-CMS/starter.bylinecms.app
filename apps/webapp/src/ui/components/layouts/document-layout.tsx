import { LayoutSidebarBoth } from '@/ui/components/layouts/layout-sidebar-both'
import { LayoutSidebarFirst } from '@/ui/components/layouts/layout-sidebar-first'
import { LayoutSidebarNone } from '@/ui/components/layouts/layout-sidebar-none'
import { LayoutSidebarSecond } from '@/ui/components/layouts/layout-sidebar-second'
import type { Locale } from '@/i18n/i18n-config'
import type { News, Page, Story } from '@/modules/content/types'

/** The layout a page, story or news item's sidebars call for. */
export function DocumentLayout({
  doc,
  lng,
  path,
  label,
}: {
  doc: Page | Story | News
  lng: Locale
  path?: string
  label?: string
}) {
  const props = { doc: doc as any, lng, path, label }
  const first = (doc as Page).sidebarFirst
  const second = (doc as Page).sidebarSecond ?? (doc as News).sidebar
  if (first?.length && second?.length) return <LayoutSidebarBoth {...props} />
  if (first?.length) return <LayoutSidebarFirst {...props} />
  if (second?.length) return <LayoutSidebarSecond {...props} />
  return <LayoutSidebarNone {...props} />
}
