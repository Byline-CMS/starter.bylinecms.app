import cx from 'clsx'

import { useTranslations } from '@/i18n/server'
import { SocialBottom } from '@/ui/components/social-bottom'
import { LangLink } from '../../i18n/components/lang-link'
import { footerNavigation } from './navigation'
import type { Locale } from '@/i18n/i18n-config'

import './site-footer.css'

const siteName = import.meta.env.VITE_SITE_NAME

const widthClass = 'mx-auto max-w-[1100px] sm:px-4 lg:px-0 xl:max-w-[1200px] 2xl:max-w-[1300px]'

export async function SiteFooter({
  lng,
  sticky = false,
}: {
  lng: Locale
  sticky?: boolean
}): Promise<React.JSX.Element> {
  const { t } = await useTranslations(lng, 'common')

  return (
    <footer className={cx('site-footer', { sticky })}>
      <div className={cx(widthClass, 'site-footer-inner')}>
        <div>
          <LangLink to="/" lng={lng} className="site-footer-name site-display">
            {siteName}
          </LangLink>
          <p className="site-footer-description">{t('siteDescription')}</p>
        </div>

        <nav className="site-footer-menu" aria-label={t('Footer menu')}>
          {footerNavigation.map((group) => (
            <div key={group.heading}>
              <h2 className="site-footer-heading">{t(group.heading)}</h2>
              <ul className="site-footer-links">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <LangLink to={link.href} lng={lng}>
                      {t(link.label)}
                    </LangLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <SocialBottom
          lng={lng}
          heading={t('Connect with Us')}
          headingClassName="site-footer-heading"
        />
      </div>

      <div className={cx(widthClass, 'site-footer-credits')}>
        <p>
          {t('copyright', { year: new Date().getFullYear(), siteName })} {t('Built with')}{' '}
          <a href="https://bylinecms.app" target="_blank" rel="noopener noreferrer">
            Byline CMS
          </a>
        </p>
        <p>
          {t('Photographs from Unsplash.')}{' '}
          <LangLink to="/about#photo-credits" lng={lng}>
            {t('Photo credits')}
          </LangLink>
        </p>
      </div>
    </footer>
  )
}
