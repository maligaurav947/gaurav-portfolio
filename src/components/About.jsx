import { useRef, useEffect, useState } from 'react'
import { stats } from '../portfolio'
function Stat({ label, value, unit }) {
  const ref = useRef(null)
  const [number, setNumber] = useState(value)
  useEffect(() => {
    if (!window.IntersectionObserver) return
    let id
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      function animate(now) {
        const t = matchMedia('(prefers-reduced-motion:reduce)').matches
          ? 1
          : Math.min(1, Math.max(0, (now - start) / 1100))
        setNumber(Math.round(value * (1 - (1 - t) ** 3)))
        if (t < 1) id = requestAnimationFrame(animate)
      }
      id = requestAnimationFrame(animate)
    })
    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(id)
    }
  }, [value])
  return (
    <div ref={ref}>
      <span className="sr">
        {value}
        {unit}{' '}
      </span>
      <strong aria-hidden="true">
        {number}
        {unit}
      </strong>
      {label}
    </div>
  )
}
export default function About() {
  return (
    <section className="wrap" id="about">
      <small>02 / Shirpur · 2022</small>
      <h2>
        My first audience
        <br />
        <em>was a classroom.</em>
      </h2>
      <p>
        I’m Gaurav Bhausaheb Mali. At MKCL, I taught JavaScript, CSS and
        responsive design to more than 50 students at a time. We learned by
        building things together.
      </p>
      <p>
        In 2023, I finished my computer engineering degree and started building
        accessible React interfaces at PHEONTECH. By April, I was working on two
        live React Native apps at Paramatrix in Navi Mumbai.
      </p>
      <div className="cards">
        {stats.map(([value, unit, label]) => (
          <Stat key={label} value={value} unit={unit} label={label} />
        ))}
      </div>
    </section>
  )
}
