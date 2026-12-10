import { useCallback, useEffect, useRef, useState } from 'react'

const easeOutExpo = (t: number) => {
  return t === 1 ? 1 : 1 - 2 ** (-10 * t)
}

type UseScrollTriggeredCountUpOptions = {
  end: number
  duration?: number
  runOnce?: boolean
  delay?: number
}

export const useScrollTriggeredCountUp = (
  ref: React.RefObject<HTMLElement | null>,
  options: UseScrollTriggeredCountUpOptions
) => {
  const { end, duration = 2000, runOnce = false, delay = 0 } = options
  const [count, setCount] = useState(0)
  const isCounting = useRef(false)
  const hasRunOnce = useRef(false) // To track if the counter has already run
  const frameRate = 1000 / 60
  const totalFrames = Math.round(duration / frameRate)

  const handleScroll: IntersectionObserverCallback = useCallback(
    ([entry]) => {
      if (entry.isIntersecting && !isCounting.current) {
        // Skip counting if runOnce is enabled and it has already run
        if (runOnce && hasRunOnce.current) return

        isCounting.current = true
        hasRunOnce.current = true // Mark as "run" if runOnce is enabled

        setTimeout(() => {
          let frame = 0

          const counter = setInterval(() => {
            frame++
            const progress = easeOutExpo(frame / totalFrames)
            setCount(Math.round(end * progress))

            if (frame === totalFrames) {
              clearInterval(counter)
              isCounting.current = false
            }
          }, frameRate)
        }, delay) // Delay before starting the counter
      } else if (!runOnce) {
        isCounting.current = false
        setCount(0) // Reset the counter when leaving the viewport if runOnce is disabled
      }
    },
    [end, totalFrames, runOnce, delay]
  )

  useEffect(() => {
    const observer = new IntersectionObserver(handleScroll, { threshold: 0.7 })
    const currentRef = ref?.current

    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [handleScroll, ref])

  return count
}
