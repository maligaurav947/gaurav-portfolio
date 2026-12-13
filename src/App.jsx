import { useEffect, useRef, useState } from 'react'
import Hero from './Hero'
import Work from './Work'
import useScroll from './useScroll'
import { stats, email, linkedin } from './portfolio'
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
      <small>01 / Shirpur · 2022</small>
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
function Skills() {
  return (
    <section className="skills" aria-label="Skills">
      <div className="strip">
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
function Process() {
  return (
    <section className="wrap" id="process">
      <small>03 / Process · Paramatrix</small>
      <h2>
        What teaching
        <br />
        <em>left me with.</em>
      </h2>
      <div className="cards">
        <div>
          <i>01</i>
          <h3>Explain</h3>
          <p>
            When I led four developers, I worked through requirements with
            management and broke the work into tasks each person could own.
          </p>
        </div>
        <div>
          <i>02</i>
          <h3>Build</h3>
          <p>
            I built mobile navigation for the CSC Investment Portal and Angular
            features for ConvX. Across projects, I used RTK Query caching and
            pagination to avoid repeat requests.
          </p>
        </div>
        <div>
          <i>03</i>
          <h3>Review</h3>
          <p>
            I used to guide students through their projects. At Paramatrix, I
            review code, track delivery and help the team see how the pieces fit
            together.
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
      <small>04 / Mumbai region · India</small>
      <h2>
        What’s your
        <br />
        <em>story?</em>
      </h2>
      <div className="actions">
        <a id="email" className="btn" href={'mailto:' + email}>
          Email me →
        </a>
        <button className="btn" id="copy" onClick={copy}>
          Copy email
        </button>
      </div>
      <output>{feedback || email}</output>
      <div className="actions socials">
        <a className="btn" href="https://github.com/maligaurav947">GitHub →</a>
        {linkedin && <a className="btn" href={linkedin}>LinkedIn →</a>}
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
