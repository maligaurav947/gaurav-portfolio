import { useRef } from 'react'
import useScrollFrame from './useScrollFrame'
const clamp = (x) => Math.min(1, Math.max(0, x))
export default function useHeroMotion() {
  const home = useRef(null),
    stage = useRef(null),
    intro = useRef(null),
    links = useRef(null),
    device = useRef(null)
  useScrollFrame((reduced) => {
    const w = innerWidth,
      h = stage.current.clientHeight,
      wide = w >= 760
    const t =
      reduced || !window.CSS?.supports('height:100svh')
        ? 0
        : clamp(scrollY / (home.current.offsetHeight - h))
    const ease = 1 - (1 - t) ** 3
    const initial = wide
      ? Math.min(w / 820, h / 810, 1.26)
      : Math.min(w / 415, 1)
    const final = Math.min(1, (h - 200) / 580, w / 470)
    const x = wide ? Math.min(w * 0.235, 300) : 0
    const y = wide
      ? 37
      : intro.current.offsetTop +
        intro.current.offsetHeight +
        42 +
        initial * 290 -
        h / 2
    device.current.style.transform = `translate(${x * (1 - ease)}px,${y * (1 - ease)}px) rotate(${(wide ? 9 : -8) * (1 - ease)}deg) scale(${initial + (final - initial) * ease})`
    const vars = stage.current.style
    vars.setProperty('--fade', 1 - clamp(t * 4))
    vars.setProperty('--story', clamp((t - 0.18) * 1.45))
    vars.setProperty('--end', clamp((t - 0.75) * 5))
    vars.setProperty('--show', clamp((t - 0.28) * 4))
    vars.setProperty(
      '--spread',
      Math.min(w * 0.413, h * 0.36, 320) * ease + 'px',
    )
    const hidden = t >= 0.25
    if (links.current.inert !== hidden) links.current.inert = hidden
  }, intro)
  return { home, stage, intro, links, device }
}
