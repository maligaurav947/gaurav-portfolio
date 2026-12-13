import { useEffect } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Work from './components/Work'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

export default function App() {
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
        <Work />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
