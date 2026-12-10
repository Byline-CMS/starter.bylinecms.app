import type { NotFoundRouteProps } from '@tanstack/react-router'

import { Button, Container, Section } from '@byline/ui/react'

import { LangLink } from '@/i18n/components/lang-link'
import { BackButton } from '@/ui/components/back-button'
import { Breadcrumbs } from '@/ui/components/breadcrumbs'

/**
 * The Next site's "Oops! Not found" page, with Home and Back.
 *
 * `router.tsx` sets `RouteNotFound` on every page route under the public
 * layout: a page that throws `notFound()` handles it itself, so the page
 * renders in the layout's chrome. The `$` catch-all route throws from its
 * loader, so URLs matching nothing get the same page inside the chrome with a
 * 404, as the Next `[...notfound]` page did.
 *
 * Do not set `notFoundComponent` on a layout route: it replaces the layout,
 * chrome included. `RootNotFound`, on `__root.tsx`, is the last resort for
 * anything no area catches (an unrecognised locale prefix, say).
 */
function NotFoundPage() {
  return (
    <>
      <Section className="py-6 pb-2">
        <Container>
          <Breadcrumbs breadcrumbs={[{ label: 'Not Found', href: '#' }]} />
        </Container>
      </Section>

      <Section className="py-6 flex flex-1 items-center justify-center">
        <Container className="prose flex items-center flex-col min-h-[350px] sm:min-h-[350px] pt-[8vh] sm:pt-[50px]">
          <h1>Oops! Not found</h1>
          <p className="text-center">
            The page or resource you&apos;re looking for could not be found.
          </p>
          <div className="not-found-actions flex gap-3 py-2 not-prose">
            <Button render={<LangLink to="/" />}>Home</Button>
            <BackButton />
          </div>
        </Container>
      </Section>
    </>
  )
}

export function RouteNotFound(_props: NotFoundRouteProps) {
  return <NotFoundPage />
}

export function RootNotFound(_props: NotFoundRouteProps) {
  return (
    <main className="flex min-h-screen flex-col">
      <NotFoundPage />
    </main>
  )
}
