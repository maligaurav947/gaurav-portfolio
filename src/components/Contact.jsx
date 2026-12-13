import { useState } from 'react'
import { email, linkedin } from '../portfolio'

function EmailLink({ address }) {
  const [feedback, setFeedback] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(address)
      setFeedback('Email copied')
    } catch {
      setFeedback('Copy unavailable. Select the address above.')
    }
  }
  return (
    <>
      <div className="emailPill">
        <a id="email" href={'mailto:' + address}>
          {address}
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
    </>
  )
}
function SocialLinks() {
  return (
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
  )
}
export default function Contact() {
  return (
    <section className="wrap" id="contact">
      <small>04 / Mumbai region · India</small>
      <h2>
        Let’s <em>talk.</em>
      </h2>
      <EmailLink address={email} />
      <SocialLinks />
    </section>
  )
}
