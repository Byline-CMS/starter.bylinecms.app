'use client'

import { useEffect, useRef } from 'react'

import cx from 'clsx'

import { useMediaQuery } from '@/hooks/use-media-query.ts'
import { motionOff } from '@/ui/animations/utils'
import { pickVariantUrl } from '@/ui/utils/image-sources.ts'
import { getMediaUrls } from '@/ui/utils/imageSources.ts'
import type { VideoProps } from './@types/index.ts'

export const VideoComponent = ({
  videoClassName,
  video,
  videoMobile,
  poster,
  position,
  showControls = true,
  autoPlay = false,
  autoPlayInViewPort = false,
  loop = false,
  bleedOnMobile = true,
  onClick,
}: VideoProps): React.JSX.Element | null => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const mobile = useMediaQuery('(max-width: 670px)')

  const src = video?.url
  const mobileSrc = videoMobile?.url

  // https://stackoverflow.com/questions/29291688/video-displayed-in-reactjs-component-not-updating
  // Video will not change or reload across page navigation in a React clien-side
  // navigate. Only on a change of source: a reload on every render would stop playback.
  // NOTE: these must stay above the early returns below - hooks cannot be called
  // conditionally.
  // biome-ignore lint/correctness/useExhaustiveDependencies: the sources are the reload trigger
  useEffect(() => {
    videoRef.current?.load()
  }, [src, mobileSrc])

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-observe after a source reload
  useEffect(() => {
    const element = videoRef.current
    if (!element) return
    if (autoPlay && motionOff()) element.pause()
    if (!autoPlayInViewPort || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && entry.intersectionRatio >= 0.7 && !motionOff()) {
          void element.play().catch(() => {}) // Browser autoplay policy may require a click.
        } else {
          element.pause()
        }
      },
      { threshold: 0.7 }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [src, mobileSrc, autoPlay, autoPlayInViewPort])

  let posterUrl: string | null | undefined
  if (poster != null && typeof poster !== 'string') {
    if (mobile) {
      // Note: we ask for small - which is the correct orientation,
      // and not mobile which is portrait.
      const imageSources = getMediaUrls('small', poster)
      posterUrl = imageSources.webp
    } else {
      const imageSources = getMediaUrls('large', poster)
      posterUrl = imageSources.webp
    }
  }
  // The video document's own poster, when the block sets none.
  posterUrl ??= pickVariantUrl(video?.poster, 'poster')

  // set the 'bleed to edge' classes that apply in all cases at mobile width.
  // TODO: very hacky. Refactor into better approach to options for photo component
  // and serialization
  let videoClasses = 'not-prose sm:w-full'
  if (bleedOnMobile === true) {
    videoClasses +=
      ' -ml-[16px] -mr-[16px] max-w-[calc(100%+32px)] sm:ml-auto sm:mr-auto sm:max-w-full'
  } else {
    videoClasses += ' ml-auto mr-auto max-w-full'
  }

  if (video?.url == null) {
    return null
  }

  // useEffect(() => {
  //   const { current: video } = videoRef
  //   if (video != null) {
  //     video.addEventListener('suspend', () => {
  //       // setShowFallback(true);
  //       // console.warn('Video was suspended, rendering fallback image.')
  //     })
  //   }
  // }, [])

  if (video != null && typeof video !== 'string') {
    return (
      // biome-ignore lint/a11y/useMediaCaption: no WebVTT track assets exist for these uploads - the Videos collection's 'caption' field is a lexical richtext caption rendered beside the video, not a subtitle track.
      <video
        poster={posterUrl as string}
        className={cx({ 'sm:rounded-lg': position !== 'full_width' }, videoClasses, videoClassName)}
        playsInline
        // Viewport autoplay is started by the observer above, not the attribute.
        autoPlay={autoPlayInViewPort ? undefined : autoPlay}
        // Browsers only autoplay muted video.
        muted={autoPlay || autoPlayInViewPort}
        loop={loop}
        controls={showControls}
        onClick={onClick}
        ref={videoRef}
      >
        {mobileSrc != null ? (
          <source src={mobileSrc} type={videoMobile?.mimeType} media="(max-width: 767px)" />
        ) : null}
        <source src={video.url ?? undefined} />
      </video>
    )
  }

  return null
}
