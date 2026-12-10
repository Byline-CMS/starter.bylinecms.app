import cx from 'clsx'

/**
 * The site logo: the site name from VITE_SITE_NAME, set in the display type. It takes the
 * colour of whatever it sits in. For a logo with a mark, add the mark here; the favicons and
 * social images are made from `src/images/brand/mark.svg`.
 */
export function SiteLogo({ className, size = 'md' }: { className?: string; size?: 'md' | 'lg' }) {
  return (
    <span
      className={cx(
        'site-display whitespace-nowrap',
        size === 'lg' ? 'text-[1.875rem]' : 'text-[1.625rem]',
        className
      )}
    >
      {import.meta.env.VITE_SITE_NAME}
    </span>
  )
}
