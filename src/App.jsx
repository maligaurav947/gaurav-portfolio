import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Hero from './Hero'
import Work from './Work'
import useScroll from './useScroll'
import { stats, email, linkedin } from './portfolio'
import './App.css'

const links = [
  ['work', 'Work'],
  ['about', 'About'],
  ['experience', 'Experience'],
]
function subscribeTheme(change) {
  const query = matchMedia('(prefers-color-scheme:dark)')
  query.addEventListener('change', change)
  window.addEventListener('storage', change)
  return () => {
    query.removeEventListener('change', change)
    window.removeEventListener('storage', change)
  }
}
function readTheme() {
  try {
    const value = localStorage.getItem('theme')
    if (value) return value === 'dark'
  } catch {
    /* Optional preference */
  }
  return matchMedia('(prefers-color-scheme:dark)').matches
}

function Navigation() {
  const menu = useRef(null)
  const [choice, setChoice] = useState(null)
  const system = useSyncExternalStore(subscribeTheme, readTheme, () => false)
  const dark = choice ?? system
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.querySelector('meta[name=theme-color]').content = dark
      ? '#0e1511'
      : '#e6ece4'
  }, [dark])
  useEffect(() => {
    function close(event) {
      if (!menu.current.open) return
      if (event.key === 'Escape') {
        menu.current.open = false
        menu.current.querySelector('summary').focus()
      } else if (!event.key && !menu.current.contains(event.target))
        menu.current.open = false
    }
    document.addEventListener('keydown', close)
    document.addEventListener('click', close)
    document.addEventListener('focusin', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('click', close)
      document.removeEventListener('focusin', close)
    }
  }, [])
  function toggle() {
    const next = dark ? 'light' : 'dark'
    setChoice(!dark)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* Private browsing */
    }
  }
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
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
          {links.map(([id, label]) => (
            <a key={id} href={'#' + id}>
              {label}
            </a>
          ))}
        </div>
        <details className="mobileMenu" ref={menu}>
          <summary aria-label="Sections">
            <svg
              width="20"
              viewBox="0 0 20 20"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M2 5h16M2 10h16M2 15h16" />
            </svg>
          </summary>
          <div>
            {links.map(([id, label]) => (
              <a
                key={id}
                href={'#' + id}
                onClick={() => {
                  menu.current.open = false
                }}
              >
                {label}
              </a>
            ))}
            <a href="./gaurav-mali.pdf" download>
              Download résumé
            </a>
          </div>
        </details>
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
          type="button"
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
function About() {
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
function Skills() {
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
const roles = [
  [
    'Aug 2023 — Present',
    'Associate Software Engineer',
    'Paramatrix Technologies',
    'I led four developers, reviewed code and coordinated delivery. I also built navigation for CSC’s Investment Portal and Angular features for ConvX. Since August 2026, I’ve been working on site at CRISP.',
  ],
  [
    'Apr — Jul 2023',
    'Trainee Software Engineer',
    'Paramatrix Technologies',
    'I integrated REST APIs and fixed production issues across two live React Native apps.',
  ],
  [
    'Jan — Apr 2023',
    'Frontend Developer Intern',
    'PHEONTECH',
    'I built accessible React interfaces and tested responsive layouts across browsers.',
  ],
  [
    'Feb 2022 — Jan 2023',
    'Senior Technical Trainer',
    'MKCL',
    'I taught JavaScript, CSS and responsive design through hands-on projects in Shirpur.',
  ],
]
function Experience() {
  return (
    <section className="wrap" id="experience">
      <small>03 / Career</small>
      <h2>
        Experience<em>.</em>
      </h2>
      <a className="download btn" href="./gaurav-mali.pdf" download>
        Download résumé (PDF) ↓
      </a>
      <ol>
        {roles.map(([dates, title, company, summary]) => (
          <li key={dates}>
            <span>{dates}</span>
            <div>
              <h3>{title}</h3>
              <em>{company}</em>
              <p>{summary}</p>
            </div>
          </li>
        ))}
      </ol>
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
      setFeedback('Copy unavailable. Select the address above.')
    }
  }
  return (
    <section className="wrap" id="contact">
      <small>04 / Mumbai region · India</small>
      <h2>
        Let’s <em>talk.</em>
      </h2>
      <div className="emailPill">
        <a id="email" href={'mailto:' + email}>
          {email}
        </a>
        <button
          type="button"
          id="copy"
          onClick={copy}
          aria-label="Copy email address"
          title="Copy email address"
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <rect x="8" y="8" width="13" height="13" rx="3" />
            <path d="M4 16a2 2 0 0 1-1-2V6a3 3 0 0 1 3-3h8a2 2 0 0 1 2 1" />
          </svg>
        </button>
      </div>
      <output aria-live="polite">{feedback}</output>
      <div className="actions socials">
        <a
          className="btn"
          href="https://github.com/maligaurav947"
          rel="noreferrer"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 .5A11.8 11.8 0 0 0 8.27 23.5c.59.11.8-.26.8-.57v-2.2c-3.29.71-3.98-1.4-3.98-1.4-.54-1.37-1.31-1.73-1.31-1.73-1.07-.74.08-.72.08-.72 1.19.08 1.81 1.22 1.81 1.22 1.06 1.81 2.77 1.29 3.44.99.11-.77.42-1.29.76-1.59-2.62-.3-5.38-1.31-5.38-5.84 0-1.29.46-2.35 1.22-3.18-.12-.3-.53-1.51.12-3.14 0 0 1-.32 3.25 1.21a11.3 11.3 0 0 1 5.93 0c2.26-1.53 3.25-1.21 3.25-1.21.65 1.63.24 2.84.12 3.14.76.83 1.22 1.89 1.22 3.18 0 4.54-2.76 5.54-5.4 5.83.43.37.81 1.09.81 2.2v3.24c0 .32.22.69.81.57A11.8 11.8 0 0 0 12 .5Z" />
          </svg>
          GitHub
        </a>
        {linkedin && (
          <a className="btn" href={linkedin} rel="noreferrer">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2ZM5.3 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.6 9v11.4H7V9Zm5.7 0v11.4h3.5v-5.7c0-1.5.3-3 2.2-3s2 1.7 2 3.1v5.6h3.5v-6.3c0-3-.6-5.4-4.2-5.4-1.8 0-3 1-3.5 1.9h-.1V9Z"
              />
            </svg>
            LinkedIn
          </a>
        )}
      </div>
    </section>
  )
}
export default function App() {
  const active = useScroll()
  useEffect(() => {
    document.documentElement.classList.toggle(
      'no-dialog',
      !window.HTMLDialogElement?.prototype.showModal,
    )
    document.documentElement.classList.add('ready')
    return () => document.documentElement.classList.remove('ready')
  }, [])
  return (
    <>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Work active={active} />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <footer>
        <span>© {new Date().getFullYear()} Gaurav Mali</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}
