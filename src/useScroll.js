import { useEffect, useState } from 'react'
const clamp = (x) => Math.min(1, Math.max(0, x))
export default function useScroll() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const $ = (selector) => document.querySelector(selector)
    const root = document.documentElement,
      reduced = matchMedia('(prefers-reduced-motion:reduce)')
    const stage = $('.stage'),
      device = $('#device'),
      projects = [...document.querySelectorAll('article')]
    let queued = 0
    function frame() {
      queued = 0
      const w = innerWidth,
        h = stage.clientHeight,
        wide = w >= 760
      const t = reduced.matches
        ? 0
        : clamp(scrollY / ($('#home').offsetHeight - h))
      const ease = 1 - (1 - t) ** 3
      const initial = wide
        ? Math.min(w / 820, h / 810, 1.26)
        : Math.min(w / 415, 1)
      const final = Math.min(1, (h - 200) / 580, w / 470)
      const x = wide ? Math.min(w * 0.235, 300) : 0
      const intro = $('.intro')
      const y = wide
        ? 37
        : intro.offsetTop + intro.offsetHeight + 42 + initial * 290 - h / 2
      device.style.transform = `translate(${x * (1 - ease)}px,${y * (1 - ease)}px) rotate(${(wide ? 9 : -8) * (1 - ease)}deg) scale(${initial + (final - initial) * ease})`
      const vars = stage.style
      vars.setProperty('--fade', 1 - clamp(t * 4))
      vars.setProperty('--story', clamp((t - 0.18) * 1.45))
      vars.setProperty('--end', clamp((t - 0.75) * 5))
      vars.setProperty('--show', clamp((t - 0.28) * 4))
      vars.setProperty(
        '--spread',
        Math.min(w * 0.413, h * 0.36, 320) * ease + 'px',
      )
      intro.inert = t >= 0.25
      $('#progress').style.transform =
        'scaleX(' + clamp(scrollY / (root.scrollHeight - innerHeight)) + ')'
      $('.pin').style.setProperty(
        '--size',
        Math.min(
          wide ? 1.08 : 1,
          ($('.pin').clientHeight - (wide ? 120 : 24)) / 580,
        ),
      )
      let index = 0
      projects.forEach((p, i) => {
        if (
          p.getBoundingClientRect().top <
          h * (wide ? 0.51 : 0.72) + (wide ? 0 : 35)
        )
          index = i
      })
      setActive(index)
    }
    function update() {
      if (!queued) queued = requestAnimationFrame(frame)
    }
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    reduced.addEventListener('change', update)
    document.fonts.addEventListener('loadingdone', update)
    const observer = new ResizeObserver(update)
    observer.observe($('.intro'))
    update()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(queued)
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
      reduced.removeEventListener('change', update)
      document.fonts.removeEventListener('loadingdone', update)
    }
  }, [])
  return active
}
