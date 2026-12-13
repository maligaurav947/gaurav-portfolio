import { useEffect, useRef, useState } from 'react'
import Hero from './Hero'
import Work from './Work'
import useScroll from './useScroll'
import { stats, email, linkedin, resume } from './portfolio'
import './App.css'

function Navigation() {
  const [choice, setChoice] = useState(() => {
    try {
      return localStorage.getItem('theme')
    } catch {
      return null
    }
  })
  const [system, setSystem] = useState(
    () => matchMedia('(prefers-color-scheme:dark)').matches,
  )
  const dark = choice ? choice === 'dark' : system
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme:dark)')
    const change = () => setSystem(media.matches)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])
  function toggle() {
    const next = dark ? 'light' : 'dark'
    setChoice(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* Private browsing */
    }
  }
  return (
    <>
      <div id="progress"></div>
      <nav aria-label="Main">
        <a className="brand" href="#home">
          <svg
            viewBox="0 0 30 30"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
          >
            <path d="M13 4 3 15l10 11M18 4l9 11-9 11" />
          </svg>
          Gaurav Mali
        </a>
        <div className="links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#process">Process</a>
        </div>
        <a className="btn" href="#contact">
          Hire me{' '}
          <svg
            width="13"
            height="13"
            viewBox="0 0 14 14"
            stroke="currentColor"
            strokeWidth="1.7"
            fill="none"
          >
            <path d="M2 12 12 2M2 2H12V12" />
          </svg>
        </a>
        <button
          id="theme"
          aria-pressed={dark}
          onClick={toggle}
          aria-label="Dark theme"
        >
          <svg
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
            strokeWidth="2"
          >
            <path id="moon" d="M21 14A9 9 0 0 1 10 3a8 8 0 0 0 11 11Z" />
            <g id="sun">
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
            </g>
          </svg>
        </button>
      </nav>
    </>
  )
}
function Stat({ label, value, unit }) {
  const ref = useRef(null)
  const [number, setNumber] = useState(0)
  useEffect(() => {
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
      <strong>
        {number}
        {unit}
      </strong>
      {label}
    </div>
  )
}
function About() {
  return (
    <section className="wrap" id="about">
      <small>01 / About me</small>
      <h2>
        I build apps for
        <br />
        <em>everyday moments.</em>
      </h2>
      <p>
        I turn ideas into seamless mobile experiences. I build fast, intuitive
        interfaces for Android and iOS. I design the flow, write the code and
        test on real devices, right down to how a button feels under your thumb.
      </p>
      <small>Sample statistics</small>
      <div className="cards">
        {stats.map(([value, unit, label]) => (
          <Stat key={label} value={value} unit={unit} label={label} />
        ))}
      </div>
    </section>
  )
}
function Skills() {
  return (
    <section className="skills" aria-label="Skills">
      <div className="strip">
        {[0, 1].map((i) => (
          <span key={i} aria-hidden={i === 1}>
            Flutter <em>SwiftUI</em> Kotlin <em>Firebase</em> Dart{' '}
            <em>Figma</em> Git <em>Compose</em> Android <em>Swift</em> iOS{' '}
            <em>REST APIs</em> SQLite <em>Clean Architecture</em>{' '}
          </span>
        ))}
      </div>
    </section>
  )
}
function Process() {
  return (
    <section className="wrap" id="process">
      <small>03 / Process</small>
      <h2>
        How I work<em>.</em>
      </h2>
      <div className="cards">
        <div>
          <i>01</i>
          <h3>Design</h3>
          <p>
            I map the shortest path to the user’s goal and test a tap-through
            prototype.
          </p>
        </div>
        <div>
          <i>02</i>
          <h3>Build</h3>
          <p>
            I build one complete flow at a time, including loading, empty and
            offline states.
          </p>
        </div>
        <div>
          <i>03</i>
          <h3>Ship</h3>
          <p>
            I test on real phones, prepare store listings and monitor crashes
            after release.
          </p>
        </div>
      </div>
    </section>
  )
}
function Contact() {
  const [feedback, setFeedback] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setFeedback('Email copied')
    } catch {
      setFeedback(email)
    }
  }
  return (
    <section className="wrap" id="contact">
      <small>04 / Contact · ● Ask about availability</small>
      <h2>
        Let’s build
        <br />
        something great<em>.</em>
      </h2>
      <div className="actions">
        <a id="email" className="btn" href={'mailto:' + email}>
          Email me →
        </a>
        <button className="btn" id="copy" onClick={copy}>
          Copy email
        </button>
      </div>
      <output>{feedback}</output>
      <div className="actions">
        <a href="https://github.com/maligaurav947">GitHub →</a>
        {linkedin && <a href={linkedin}>LinkedIn →</a>}
        {resume && <a href={resume}>Résumé →</a>}
      </div>
    </section>
  )
}
export default function App() {
  const active = useScroll()
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Work active={active} />
        <Skills />
        <Process />
        <Contact />
      </main>
      <footer>
        <span>© {new Date().getFullYear()} Gaurav Mali</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}
