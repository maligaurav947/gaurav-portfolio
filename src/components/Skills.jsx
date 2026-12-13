import { useRef, useEffect, useState } from 'react'
export default function Skills() {
  const [paused, setPaused] = useState(false)
  const strip = useRef(null)
  useEffect(() => {
    if (!window.IntersectionObserver) return
    const node = strip.current
    const observer = new IntersectionObserver(([entry]) => {
      node.style.animationPlayState = entry.isIntersecting ? '' : 'paused'
    })
    observer.observe(node.parentElement)
    return () => observer.disconnect()
  }, [])
  return (
    <section className="skills" aria-label="Skills">
      <button
        type="button"
        className="motion"
        onClick={() => setPaused(!paused)}
      >
        {paused ? 'Play skills' : 'Pause skills'}
      </button>
      <div ref={strip} className={paused ? 'strip paused' : 'strip'}>
        {[0, 1].map((i) => (
          <span key={i} aria-hidden={i === 1}>
            React Native <em>TypeScript</em> Angular <em>React</em> Redux
            Toolkit <em>RTK Query</em> JavaScript <em>.NET</em> SQL{' '}
            <em>REST APIs</em> Git <em>Postman</em>{' '}
          </span>
        ))}
      </div>
    </section>
  )
}
