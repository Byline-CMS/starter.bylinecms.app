'use client'

import cx from 'clsx'

import type { VimeoProps } from './@types'

export const VimeoPlayer = ({ url, bleedOnMobile = true, position }: VimeoProps) => {
  let message: string | null = null

  if (url == null || url?.length === 0) {
    message = 'Please enter a Vimeo video URL.'
  }

  // Extract the Vimeo video ID from the URL
  const videoIdMatch = url.match(/(?:vimeo\.com\/)(\d+)/)
  const videoId = videoIdMatch ? videoIdMatch[1] : null

  if (videoId == null) {
    message = 'Please enter a valid Vimeo URL.'
  }

  if (message != null) {
    return <span>{message}</span>
  }

  let iFrameClasses = 'md:rounded-lg not-prose'
  if (bleedOnMobile === true) {
    iFrameClasses +=
      ' -ml-[16px] sm:ml-0 -mr-[16px] sm:ml-0 w-[calc(100%+32px)] sm:w-full sm:ml-auto sm:mr-auto'
  } else {
    iFrameClasses += ' ml-auto mr-auto max-w-full w-full'
  }

  return (
    <iframe
      style={{
        aspectRatio: '16 / 9',
      }}
      className={cx({ 'md:rounded-lg': position !== 'full_width' }, iFrameClasses)}
      src={`https://player.vimeo.com/video/${videoId}`}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen={false}
      title="Vimeo Video"
    />
  )
}
