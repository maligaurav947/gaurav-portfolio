import { useRef, useState } from 'react'
import useScrollFrame from './useScrollFrame'
export default function useProjectScroll() {
  const pin = useRef(null)
  const items = useRef([])
  const [active, setActive] = useState(0)
  useScrollFrame(() => {
    const wide = innerWidth >= 760
    const threshold = wide ? innerHeight * 0.51 : innerHeight * 0.72 + 35
    const index = items.current.findLastIndex(
      (item) => item && item.getBoundingClientRect().top < threshold,
    )
    const size = Math.min(
      wide ? 1.08 : 1,
      (pin.current.clientHeight - (wide ? 120 : 24)) / 580,
    )
    pin.current.style.setProperty('--size', size)
    const next = Math.max(0, index)
    if (next !== active) setActive(next)
  }, pin)
  return { pin, items, active }
}
