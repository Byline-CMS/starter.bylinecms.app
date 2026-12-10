'use client'

import cx from 'clsx'

import type { YouTubeProps } from './@types'

export const YouTubePlayer = ({ url, bleedOnMobile = true, position }: YouTubeProps) => {
  let message: string | null = null

  if (url == null || url?.length === 0) {
    message = 'Please enter a YouTube video URL.'
  }

  // Extract the video ID from the URL
  const videoIdMatch = url.match(
    /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/
  )
  const videoId = videoIdMatch ? videoIdMatch[1] : null

  if (!videoId) {
    message = 'Please enter a valid YouTube URL.'
  }

  if (message != null) {
    return <span>{message}</span>
  }

  // set the 'bleed to edge' classes that apply in all cases at mobile width.
  // TODO: very hacky. Refactor into better approach to options for photo component
  // and serialization
  let iFrameClasses = 'not-prose sm:rounded-lg'
  if (bleedOnMobile === true) {
    iFrameClasses +=
      ' -ml-[16px] sm:ml-0 -mr-[16px] sm:ml-0 w-[calc(100%+32px)] sm:w-full sm:ml-auto sm:mr-auto'
  } else {
    iFrameClasses += ' ml-auto mr-auto max-w-full w-full'
  }

  return (
    <iframe
      className={cx({ 'md:rounded-lg': position !== 'full_width' }, iFrameClasses)}
      style={{
        aspectRatio: '16 / 9',
      }}
      src={`https://www.youtube-nocookie.com/embed/${videoId}`}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen={false}
      title="YouTube Video"
    />
  )
}
