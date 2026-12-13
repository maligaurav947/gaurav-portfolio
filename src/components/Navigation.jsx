import { useRef, useEffect } from 'react'
import useTheme from '../hooks/useTheme'
import useScrollFrame from '../hooks/useScrollFrame'
const links = [
  ['work', 'Work'],
  ['about', 'About'],
  ['experience', 'Experience'],
]

function SectionLinks({ onSelect }) {
  return links.map(([id, label]) => (
    <a key={id} href={'#' + id} onClick={onSelect}>
      {label}
    </a>
  ))
}
function ProgressBar() {
  const progress = useRef(null)
  useScrollFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight
    const ratio = max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0
    progress.current.style.transform = 'scaleX(' + ratio + ')'
  })
  return <div ref={progress} id="progress" />
}
function MobileMenu() {
  const menu = useRef(null)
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
  return (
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
        <SectionLinks
          onSelect={() => {
            menu.current.open = false
          }}
        />
        <a href="./gaurav-mali.pdf" download>
          Download résumé
        </a>
      </div>
    </details>
  )
}
export default function Navigation() {
  const { dark, toggle } = useTheme()
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <ProgressBar />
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
          <SectionLinks />
        </div>
        <MobileMenu />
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
