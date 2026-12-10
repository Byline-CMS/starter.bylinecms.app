import { Container } from '@byline/ui/react'
import cx from 'clsx'

import { RenderBlocks } from '@/ui/byline/render-blocks'
import type { Locale } from '@/i18n/i18n-config'
import type { Part } from '@/modules/content/types'

import '../home.css'

interface HomeSlotProps {
  /** The part to show, from `partByPath`. Without one the slot renders nothing. */
  part: Part | undefined
  lng: Locale
  /** The band the slot sits on: white, or slate ink with light text. */
  tone?: 'light' | 'ink'
  /** Let the blocks run the full width of the page instead of the container's. */
  bleed?: boolean
  /** Show the part's title as the section heading. */
  heading?: boolean
  id?: string
  className?: string
}

/**
 * One editable area of the home page. The page decides where the slot sits, how wide it is and
 * what it sits on; an editor decides which blocks are in the part. Blocks are transparent here,
 * so any block works on either ground.
 */
export function HomeSlot({
  part,
  lng,
  tone = 'light',
  bleed = false,
  heading = false,
  id,
  className,
}: HomeSlotProps): React.JSX.Element | null {
  if (part == null) return null
  const blocks = (
    <RenderBlocks blocks={part.content} lng={lng} constrainedLayout={!bleed} bleed={bleed} />
  )
  return (
    <section
      id={id}
      className={cx(
        'home-slot',
        // `dark` on an ink slot turns on every block's dark-theme styles, in either theme.
        { 'home-slot--ink dark': tone === 'ink', 'home-slot--bleed': bleed },
        className
      )}
    >
      {heading && (
        <Container>
          <h2 className="home-heading site-display">{part.title}</h2>
        </Container>
      )}
      {bleed ? blocks : <Container className="prose">{blocks}</Container>}
    </section>
  )
}
