'use client'

/**
 * TODO: Consider moving to middleware - which can set an http header value, to be read
 * by root server layout.tsx file, which in turn can set the html data
 * attribute - without a FOUC on first load for a non-public area.
 */

import { useEffect } from 'react'

import { usePathname } from '@/lib/navigation'

export function AreaThemeDetector() {
  const pathname = usePathname()

  useEffect(() => {
    const html = document.documentElement
    const isProtectedRoute =
      pathname.includes('/admin') ||
      pathname.includes('/account') ||
      pathname.includes('/dashboard')

    if (isProtectedRoute) {
      html.setAttribute('data-theme-context', 'protected')
    } else {
      html.setAttribute('data-theme-context', 'public')
    }
  }, [pathname])

  return null
}
