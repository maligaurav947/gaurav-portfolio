import Phone from './Phone'
import useProjectScroll from '../hooks/useProjectScroll'
import { useRef } from 'react'
import { projects } from '../portfolio'
function Project({ project, active, ref }) {
  const dialog = useRef(null)
  const { category, name, description, tech, result, notes } = project
  return (
    <article ref={ref} className={active ? 'active' : ''}>
      <small>{category}</small>
      <h3>{name}</h3>
      <p>{description}</p>
      <div className="tags">
        {tech.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <mark>{result}</mark>
      <button
        type="button"
        className="notes"
        aria-label={`Project notes for ${name}`}
        aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}
      >
        Project notes →
      </button>
      <details className="staticNotes">
        <summary>Project notes</summary>
        <p>{notes}</p>
      </details>
      <dialog ref={dialog} aria-label={name + ' project notes'}>
        <h3>{name}</h3>
        <p>{notes}</p>
        <form method="dialog">
          <button type="submit" className="btn">
            Close
          </button>
        </form>
      </dialog>
    </article>
  )
}
// Concept screens based on the work, with illustrative interface data.
const previews = [
  <>
    <div className="lesson">
      <div className="book">JS</div>Classroom session<h4>JavaScript basics</h4>
      <progress max="4" value="3" />3 of 4 sections complete
    </div>
    <h4>Assessment</h4>
    {['Variables', 'Functions', 'Arrays'].map((label) => (
      <div className="sampleRow" key={label}>
        {label}
        <span>✓</span>
      </div>
    ))}
    <div className="sampleAction">Continue session →</div>
  </>,
  <>
    <div className="swatches">
      {['#334aff', '#cdf564', '#ffa67f', '#cabbff'].map((color) => (
        <i key={color} style={{ '--swatch': color }} />
      ))}
    </div>
    <h4>Buttons</h4>
    <div className="sampleAction">Save changes</div>
    <div className="sampleAction pending">Saving…</div>
    <h4>Notifications</h4>
    <div className="sampleRow">
      ✓ Changes saved <span>×</span>
    </div>
    <div className="sampleRow">
      Review your details <span>→</span>
    </div>
  </>,
  <>
    <div className="lesson">
      Operations overview<h4>Weekly reports</h4>
      <div className="plot">
        {[29, 56, 47, 72, 62, 90, 100].map((n) => (
          <i key={n} style={{ '--bar': n + '%' }} />
        ))}
      </div>
      <div className="sceneNav">
        {[...'MTWTFSS'].map((day, i) => (
          <span key={i}>{day}</span>
        ))}
      </div>
    </div>
    <h4>Data sources</h4>
    {['Operations', 'Accounts', 'Reporting'].map((label) => (
      <div key={label} className="sampleRow">
        {label}
        <span>● Synced</span>
      </div>
    ))}
  </>,
]

export default function Work() {
  const { pin, items, active } = useProjectScroll()
  return (
    <section className="wrap" id="work">
      <small>01 / Paramatrix · Illustrated previews</small>
      <h2>
        Selected work<em>.</em>
      </h2>
      <div className="story">
        <div className="pin" ref={pin} aria-hidden="true">
          <Phone>
            {projects.map(({ name }, i) => (
              <div
                key={name}
                className={'screen scene' + i + (active === i ? ' active' : '')}
              >
                <div className="sceneNav">
                  ● 0{i + 1} / 03 <span>•••</span>
                </div>
                <b>{name}</b>
                {previews[i]}
              </div>
            ))}
          </Phone>
        </div>
        <div>
          {projects.map((project, i) => (
            <Project
              ref={(node) => {
                items.current[i] = node
              }}
              key={project.name}
              project={project}
              active={active === i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
