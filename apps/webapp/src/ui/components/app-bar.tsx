'use client'

import { useEffect, useState } from 'react'

import { Hamburger } from '@byline/ui/react'
import cx from 'clsx'

import { ProgressBar } from '@/context/progress-bar-provider'
import { LanguageMenu } from '@/i18n/components/language-menu'
import { pathWithoutLocale } from '@/i18n/utils'
import { usePathname } from '@/lib/navigation'
import { MainMenu } from '@/ui/components/main-menu'
import { MobileMenu } from '@/ui/components/mobile-menu'
import { ThemeSwitch } from '@/ui/theme/theme-switch'
import { BrandingDefault } from './app-bar-components/branding-default'
import { isHomePath } from './navigation'
import type { Locale } from '@/i18n/i18n-config'
import type { Translations } from '@/i18n/server'

import './site-header.css'

/** How far the home page scrolls before the bar turns solid. */
const OVERLAY_SCROLL_LIMIT = 100

interface AppBarProps {
  className?: string
  translations: Translations['common']
  lng: Locale
  ref?: React.Ref<HTMLDivElement>
}
export type Ref = HTMLDivElement

/**
 * The site header. On the home page it starts transparent over the hero, which slides up under
 * it, and turns solid once the page scrolls; everywhere else it is solid. `data-overlay` on the
 * header carries that state, and `site-header.css` colours the bar and its controls from it.
 */
export const AppBar = ({
  className,
  translations: _translations,
  lng,
  ref,
  ...other
}: AppBarProps) => {
  const isHome = isHomePath(pathWithoutLocale(usePathname()))
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [hasScrolled, setHasScrolled] = useState(false)

  useEffect(() => {
    const closeMenu = (): void => setMobileMenuOpen(false)
    const onScroll = (): void => setHasScrolled(window.scrollY > OVERLAY_SCROLL_LIMIT)
    onScroll()
    window.addEventListener('click', closeMenu)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('click', closeMenu)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const overlay = isHome && !hasScrolled && !mobileMenuOpen

  return (
    <>
      <ProgressBar className="fixed h-1 shadow-lg z-50 shadow-accent-500/20 bg-accent-400 top-0" />
      <header
        id="header"
        className="site-header sticky top-0 z-20 w-full"
        data-overlay={overlay}
        data-home={isHome}
      >
        <div className={cx('site-header-bar w-full', className)} ref={ref} {...other}>
          <div
            id="app-bar"
            className="app-bar flex min-h-[60px] w-full items-center justify-between gap-2 pl-0 pr-[12px]"
          >
            <div className="lg:flex-initial mr-auto">
              <BrandingDefault lng={lng} />
            </div>
            <MainMenu lng={lng} />
            <div className="flex">
              <LanguageMenu lng={lng} color="fill-current" />
              <ThemeSwitch />
              <div className="lg:hidden">
                <Hamburger open={mobileMenuOpen} onChange={setMobileMenuOpen} />
              </div>
              <MobileMenu
                lng={lng}
                open={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
              />
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
