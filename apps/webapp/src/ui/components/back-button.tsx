'use client'

import { Button, ReturnIcon } from '@byline/ui/react'

import { useRouter } from '@/lib/navigation'

export function BackButton() {
  const router = useRouter()

  return (
    <Button
      onClick={() => {
        router.back()
      }}
    >
      Back <ReturnIcon width="18px" height="18px" svgClassName="fill-white stroke-white" />
    </Button>
  )
}
