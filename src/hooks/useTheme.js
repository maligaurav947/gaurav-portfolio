import { useEffect, useState, useSyncExternalStore } from 'react'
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

export default function useTheme() {
  const [choice, setChoice] = useState(null)
  const system = useSyncExternalStore(subscribeTheme, readTheme, () => false)
  const dark = choice ?? system
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.querySelector('meta[name=theme-color]').content = dark
      ? '#0e1511'
      : '#e6ece4'
  }, [dark])
  function toggle() {
    const next = dark ? 'light' : 'dark'
    setChoice(!dark)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* Private browsing */
    }
  }
  return { dark, toggle }
}
