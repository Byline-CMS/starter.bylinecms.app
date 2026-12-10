import { Container } from '@byline/ui/react'
import cx from 'clsx'

import { ButtonLink } from '@/ui/byline/components/link/link-field'
import { LexicalRichText } from '@/ui/byline/components/richtext-lexical'
import { bannerLinkClass } from './link-class'
import type { Locale } from '@/i18n/i18n-config'
import type { BannerBlockData } from '~/blocks/banner-block'

interface Props {
  id: string
  block: BannerBlockData
  lng: Locale
  constrainedLayout?: boolean
  className?: string
}

export function BannerBlock({
  id,
  block,
  lng,
  className,
  constrainedLayout,
}: Props): React.JSX.Element | null {
  const banner = block
  const bannerText = banner.bannerText as unknown as { root?: { children?: never[] } }
  const position = banner.position || 'default'

  const fullWidth = position === 'full_width'

  return (
    <Outer
      boxed={position === 'wide' && constrainedLayout === false}
      className={cx('not-prose', fullWidth ? 'py-0' : 'py-12', {
        'px-4': position === 'default' && constrainedLayout === false,
      })}
    >
      <div
        id={id}
        className={cx(
          'banner-wrapper bg-primary-700 text-white',
          {
            'mx-auto max-w-[920px] px-6 py-10 sm:px-10': position === 'default',
            'px-6 py-12 sm:px-12': position === 'wide',
            'py-16': fullWidth,
          },
          className
        )}
      >
        <Inner fullWidth={fullWidth}>
          <span className="mb-6 block h-[6px] w-16 bg-accent-400" aria-hidden />
          <h2 className="banner-heading site-display m-0 mb-4 max-w-[22ch] text-balance text-[clamp(2rem,4vw,3.25rem)] text-white">
            {banner.tagline}
          </h2>
          <div className="banner-text mb-8 max-w-[60ch] text-lg text-white/90 [&_p]:my-3 [&_p:first-of-type]:mt-0">
            <LexicalRichText lng={lng} nodes={bannerText.root?.children ?? []} />
          </div>
          <div className="ctas flex flex-wrap gap-3">
            {banner.links?.map((item, index) => (
              <ButtonLink
                className={bannerLinkClass(item.appearance, index)}
                key={item._id}
                lng={lng}
                link={{
                  type: 'custom',
                  url: item.url,
                  label: item.label,
                  newTab: item.newTab,
                  // The class above carries the look; the kit's own variants stay out of it.
                  appearance: null,
                }}
                size="lg"
              />
            ))}
          </div>
        </Inner>
      </div>
    </Outer>
  )
}

/**
 * A wide banner is as wide as the page container. Inside a page's own container it already is;
 * where blocks run edge to edge it brings the container with it.
 */
function Outer({
  boxed,
  className,
  children,
}: {
  boxed: boolean
  className: string
  children: React.ReactNode
}) {
  return boxed ? (
    <Container className={className}>{children}</Container>
  ) : (
    <div className={className}>{children}</div>
  )
}

/** A full-width banner keeps its text in the page container; the others are already boxed. */
function Inner({ fullWidth, children }: { fullWidth: boolean; children: React.ReactNode }) {
  return fullWidth ? <Container>{children}</Container> : <>{children}</>
}
