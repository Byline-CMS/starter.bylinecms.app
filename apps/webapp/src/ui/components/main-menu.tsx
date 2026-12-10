import type * as React from 'react'

import { NavigationMenu } from '@base-ui/react/navigation-menu'

import { useTranslations } from '@/i18n/client'
import { useLangNavigation } from '@/i18n/hooks/use-lang-navigation'
import { pathWithoutLocale } from '@/i18n/utils'
import { usePathname } from '@/lib/navigation'
import { MainMenuActions } from './main-menu-actions'
import { isActivePath, primaryNavigation } from './navigation'
import type { Locale } from '@/i18n/i18n-config'

import './main-menu.css'

/** The desktop menu: a flat row of section links, then search and the language switch. */
export function MainMenu({ lng }: { lng: Locale }): React.JSX.Element {
  const { t } = useTranslations('common')
  return (
    <div className="main-menu-wrapper">
      <NavigationMenu.Root id="main-menu" className="main-menu-root">
        <NavigationMenu.List className="main-menu-list">
          {primaryNavigation.map((item) => (
            <NavigationMenu.Item key={item.href} className="main-menu-item">
              <LinkItem href={item.href} lng={lng} label={t(item.label)} />
            </NavigationMenu.Item>
          ))}
        </NavigationMenu.List>
      </NavigationMenu.Root>
      <MainMenuActions initialLocale={lng} />
    </div>
  )
}

interface LinkItemProps {
  href: string
  lng: Locale
  label: string
}

const LinkItem = ({ href, lng, label }: LinkItemProps) => {
  const { navigate, getHref } = useLangNavigation(lng)
  const pathname = usePathname()

  return (
    <NavigationMenu.Link
      className="main-menu-link-item"
      // Copied into an invisible bold ::after, so bolding never changes the width.
      data-text={label}
      active={isActivePath(pathWithoutLocale(pathname), href)}
      href={getHref(href)}
      onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault()
        navigate({ href, smoothScrollToTop: true })
      }}
    >
      {label}
    </NavigationMenu.Link>
  )
}
