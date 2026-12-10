import type { Ref } from 'react'

export interface PhotoProps {
  photo: any // Payload media
  constrainedLayout?: boolean
  position?: 'default' | 'wide' | 'full_width' | null
  size?: 'auto' | 'small' | 'medium'
  bleedOnMobile?: boolean
  caption?: string
  htmlElement?: string
  alt?: string
  className?: string
  imgClassName?: string
  onLoad?: () => void
  ref?: Ref<null | HTMLImageElement>
}
