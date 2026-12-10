import { useMemo } from 'react'
import {
  Link as RouterLink,
  useRouterState,
  useRouter as useTanStackRouter,
} from '@tanstack/react-router'

import { localeOutputRewrite } from '@/i18n/locale-rewrite'

/** Shared UI navigation over TanStack Router. */
export function usePathname() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  return localeOutputRewrite(new URL(pathname, 'http://internal')).pathname
}

export function useSearchParams() {
  const query = useRouterState({ select: (state) => state.location.searchStr })
  return useMemo(() => new URLSearchParams(query), [query])
}

export function useRouter() {
  const router = useTanStackRouter()
  return useMemo(
    () => ({
      push: (href: string, options?: { scroll?: boolean }) =>
        router.navigate({ href, resetScroll: options?.scroll ?? true }),
      replace: (href: string, options?: { scroll?: boolean }) =>
        router.navigate({ href, replace: true, resetScroll: options?.scroll ?? true }),
      refresh: () => router.invalidate(),
      back: () => router.history.back(),
    }),
    [router]
  )
}

export default function Link({
  href,
  children,
  prefetch,
  scroll = true,
  ...rest
}: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: string
  prefetch?: boolean
  scroll?: boolean
}) {
  return (
    <RouterLink
      to={href}
      preload={prefetch === false ? false : 'intent'}
      resetScroll={scroll}
      {...rest}
    >
      {children}
    </RouterLink>
  )
}
