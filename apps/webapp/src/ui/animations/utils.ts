enum Animations {
  ON = 'on',
  OFF = 'off',
}

enum AnimationsSource {
  STORED = 'stored',
  SYSTEM = 'system',
  DEFAULT = 'default',
}

const PREFERS_REDUCED_MOTION_MQ = '(prefers-reduced-motion: reduce)'
const ANIMATIONS_STORAGE_KEY = 'animations'
const DEFAULT_ANIMATIONS = Animations.ON

function getPrefersAnimations(): Animations {
  if (typeof document !== 'undefined') {
    return window.matchMedia(PREFERS_REDUCED_MOTION_MQ).matches ? Animations.OFF : Animations.ON
  }
  return DEFAULT_ANIMATIONS
}

/**
 * Apply the animations preference to the document. CSS keys off
 * `html[data-animations="off"]`, so this is the single runtime
 * source of truth.
 */
function setPrefersAnimations(animations: Animations): void {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.animations = animations
  }
}

/**
 * Resolved motion preference for JS-driven effects (smooth scrolling,
 * autoplay, reveal observers). Reads the DOM hint set before paint by
 * EarlyAnimationsDetector, falling back to the OS prefers-reduced-motion
 * media query when the script hasn't run. SSR-safe (returns false).
 */
function motionOff(): boolean {
  if (typeof document === 'undefined') return false
  const animations = document.documentElement.dataset.animations
  if (animations != null) return animations === (Animations.OFF as string)
  return window.matchMedia(PREFERS_REDUCED_MOTION_MQ).matches
}

// Helper to type check Animations value
const animationsValues: Animations[] = Object.values(Animations)
function isAnimations(value: unknown): value is Animations {
  return typeof value === 'string' && animationsValues.includes(value as Animations)
}

export {
  ANIMATIONS_STORAGE_KEY,
  Animations,
  AnimationsSource,
  DEFAULT_ANIMATIONS,
  getPrefersAnimations,
  isAnimations,
  motionOff,
  PREFERS_REDUCED_MOTION_MQ,
  setPrefersAnimations,
}
