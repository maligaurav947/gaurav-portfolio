import { useEffect, useEffectEvent } from 'react'

// Keep the latest callback without resubscribing when a section renders.
export default function useScrollFrame(callback, observe) {
  const frame = useEffectEvent(callback)
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion:reduce)')
    let queued = 0
    function update() {
      if (!queued)
        queued = requestAnimationFrame(() => {
          queued = 0
          frame(reduced.matches)
        })
    }
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    reduced.addEventListener('change', update)
    document.fonts.addEventListener('loadingdone', update)
    const observer = window.ResizeObserver && new ResizeObserver(update)
    if (observe?.current) observer?.observe(observe.current)
    update()
    return () => {
      observer?.disconnect()
      cancelAnimationFrame(queued)
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
      reduced.removeEventListener('change', update)
      document.fonts.removeEventListener('loadingdone', update)
    }
  }, [observe])
}
