'use client'

import { Link } from '@tanstack/react-router'

import type { PaginationProps } from '@byline/ui/react'
import {
  ChevronLeftDoubleIcon,
  ChevronLeftIcon,
  ChevronRightDoubleIcon,
  ChevronRightIcon,
  Pagination,
} from '@byline/ui/react'

import type { Locale } from '@/i18n/i18n-config'

interface RouterPageProps extends PaginationProps {
  lng: Locale
  smoothScrollToTop?: boolean
}

/**
 * Pager links for list views. Each link keeps the current route and its params
 * and changes only `?page`: TanStack's relative `to="."` with a `search`
 * function. Page 1 drops `page` for a canonical URL. Numbers stay numbers, so
 * the router serialises `?page=2`, not a quoted string.
 *
 * Ported from the Next.js pager, which handed `LangLink` bare `?page=n` and
 * `.` targets. Under TanStack those resolved to `/$lng?page=n`, matched the
 * public `$slug` route, and every page past the first crashed.
 *
 * `lng` is kept in the props so existing callers compile; the current route
 * already carries the locale.
 */
export function RouterPager({
  className,
  lng: _lng,
  smoothScrollToTop: _smoothScrollToTop,
  'aria-label': ariaLabel,
  ...rest
}: RouterPageProps): React.JSX.Element {
  const toPage = (page: number | undefined) => (
    <Link
      to="."
      search={(previous: Record<string, unknown>) => {
        const { page: _page, ...search } = previous
        return page == null || page <= 1 ? search : { ...search, page }
      }}
    />
  )

  return (
    <Pagination {...rest}>
      <Pagination.Root className={className} ariaLabel={ariaLabel}>
        <Pagination.Pager
          renderFirst={(key, item) => {
            return (
              <Pagination.First
                render={item.disabled ? <div /> : toPage(1)}
                key={key}
                disabled={item.disabled}
              >
                <ChevronLeftDoubleIcon width="18px" />
              </Pagination.First>
            )
          }}
          renderPrevious={(key, item) => {
            return (
              <Pagination.Previous
                render={item.disabled ? <div /> : toPage(item.page)}
                key={key}
                disabled={item.disabled}
              >
                <ChevronLeftIcon width="18px" />
              </Pagination.Previous>
            )
          }}
          renderPageNumber={(key, item) => {
            return (
              <Pagination.Number
                render={item.disabled ? <div /> : toPage(item.page)}
                key={key}
                page={item.page}
                selected={item.selected}
                disabled={item.disabled}
              >
                {item.page}
              </Pagination.Number>
            )
          }}
          renderNext={(key, item) => {
            return (
              <Pagination.Next
                render={item.disabled ? <div /> : toPage(item.page)}
                key={key}
                page={item.page}
                disabled={item.disabled}
              >
                <ChevronRightIcon width="18px" />
              </Pagination.Next>
            )
          }}
          renderLast={(key, item, count) => {
            return (
              <Pagination.Last
                render={item.disabled ? <div /> : toPage(count)}
                key={key}
                disabled={item.disabled}
                count={count}
              >
                <ChevronRightDoubleIcon width="18px" />
              </Pagination.Last>
            )
          }}
          renderEllipses={(key) => {
            return <Pagination.Ellipses key={key} />
          }}
        />
      </Pagination.Root>
    </Pagination>
  )
}
