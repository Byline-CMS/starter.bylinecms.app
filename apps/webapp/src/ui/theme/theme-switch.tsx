'use client'

import type React from 'react'

import { LightIcon, MoonIcon } from '@byline/ui/react'
import cx from 'clsx'

import { useTheme } from './provider'
import { Theme } from './utils'

import './theme-switch.css'

type ThemeSwitchIntrinsicProps = React.JSX.IntrinsicElements['button']
interface ThemeSwitchProps extends ThemeSwitchIntrinsicProps {
  className?: string
  moonIconClassName?: string
  lightIconClassName?: string
  ref?: React.Ref<HTMLButtonElement>
}

const ThemeSwitch = ({
  className,
  moonIconClassName,
  lightIconClassName,
  ref,
  ...rest
}: ThemeSwitchProps) => {
  const { theme, setTheme } = useTheme()
  const isDark = theme === Theme.DARK

  const handleThemeChange = (): void => {
    setTheme(isDark ? Theme.LIGHT : Theme.DARK)
  }

  const classes = cx('component--theme-switch flex items-center justify-center', className)

  // A native button takes focus, and Enter and Space press it, so it needs no
  // key handler. (The onKeyDown this replaced toggled the theme on every key,
  // Tab included.) Its contents are spans: a button holds phrasing content only.
  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      aria-label="Change theme"
      onClick={handleThemeChange}
      {...rest}
    >
      <span className="relative w-[24px] h-[24px] flex items-center justify-center">
        {/* Both icons are always rendered; CSS handles visibility to avoid hydration mismatches */}
        <span className="light">
          <LightIcon svgClassName={lightIconClassName} />
        </span>
        <span className="moon">
          <MoonIcon svgClassName={moonIconClassName} height="22px" width="22px" />
        </span>
      </span>
    </button>
  )
}

ThemeSwitch.displayName = 'ThemeSwitch'

export { ThemeSwitch }
export type { ThemeSwitchProps }
