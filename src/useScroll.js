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
        ? 1
        : clamp(scrollY / ($('#home').offsetHeight - h))
      const ease = 1 - (1 - t) ** 3,
        initial = Math.min(w / 342, h / 498, 2.26),
        final = Math.min(1, (h - 166) / 580, w / 470)
      const scale = initial + (final - initial) * ease
      const start =
        Math.max(h * (wide ? 0.26 : 0.3), 92) + 290 * initial - h / 2
      device.style.transform =
        'translateY(' +
        (start * (1 - ease) - ease * 6) +
        'px) rotate(' +
        -9 * (1 - ease) +
        'deg) scale(' +
        scale +
        ')'
      const vars = stage.style
      vars.setProperty('--story', reduced.matches ? 0 : clamp((t - 0.17) * 2))
      vars.setProperty('--fade', 1 - clamp(t * 2.7))
      vars.setProperty('--end', clamp((t - 0.68) * 4))
      vars.setProperty('--show', clamp((t - 0.08) * 3))
      vars.setProperty(
        '--spread',
        Math.min(w * 0.413, h * 0.36, 320) * ease + 'px',
      )
      $('.hint').style.visibility = t > 0.38 ? 'hidden' : 'visible'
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
    update()
    return () => {
      cancelAnimationFrame(queued)
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
      reduced.removeEventListener('change', update)
      document.fonts.removeEventListener('loadingdone', update)
    }
  }, [])
  return active
}
