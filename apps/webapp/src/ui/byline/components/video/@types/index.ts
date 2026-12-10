import type { Ref } from 'react'

export interface VideoProps {
  video: any // Payload media
  /** Lower-bitrate encode of the same footage, served below 768px. */
  videoMobile?: any
  poster?: any
  showControls?: boolean
  autoPlay?: boolean
  autoPlayInViewPort?: boolean
  loop?: boolean
  constrainedLayout?: boolean
  position?: 'default' | 'wide' | 'full_width' | null
  bleedOnMobile?: boolean
  caption?: string
  htmlElement?: string
  alt?: string
  className?: string
  videoClassName?: string
  onClick?: () => void
  onLoad?: () => void
  ref?: Ref<null | HTMLVideoElement>
}
