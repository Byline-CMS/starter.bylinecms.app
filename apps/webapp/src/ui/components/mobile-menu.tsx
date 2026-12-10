'use client'

import cx from 'clsx'
import { useSwipeable } from 'react-swipeable'

import { useTranslations } from '@/i18n/client'
import { useLangNavigation } from '@/i18n/hooks/use-lang-navigation'
import { pathWithoutLocale } from '@/i18n/utils'
import { usePathname } from '@/lib/navigation'
import { isActivePath, primaryNavigation } from './navigation'
import type { Locale } from '@/i18n/i18n-config'

import './mobile-menu.css'

interface MobileMenuProps {
  open: boolean
  lng: Locale
  onClose: () => void
  joinRef?: any
}

/** The mobile drawer: the same flat links as the main menu, plus search. */
export function MobileMenu({
  open,
  lng,
  onClose,
  joinRef: _joinRef,
  ...other
}: MobileMenuProps): React.JSX.Element {
  const { t } = useTranslations('common')
  const { navigate, getHref } = useLangNavigation(lng)
  const pathname = pathWithoutLocale(usePathname())
  const handlers = useSwipeable({ onSwipedRight: () => onClose?.() })

  const go = (href: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    onClose?.()
    navigate({ href, smoothScrollToTop: true })
  }

  return (
    <div
      id="mobile-menu"
      {...other}
      {...handlers}
      className="mobile-menu"
      data-open={open || undefined}
    >
      <nav className="mobile-menu-inner" aria-label={t('Main menu')}>
        <ul className="mobile-menu-list">
          {[...primaryNavigation, { label: 'Search', href: '/search' } as const].map((item) => {
            const active = isActivePath(pathname, item.href)
            return (
              <li key={item.href} className="mobile-menu-item">
                <a
                  href={getHref(item.href)}
                  onClick={go(item.href)}
                  aria-current={active ? 'page' : undefined}
                  className={cx('mobile-menu-trigger', { active })}
                >
                  {t(item.label)}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
