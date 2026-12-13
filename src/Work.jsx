import { useRef } from 'react'
import { Status } from './Hero'
import { projects } from './portfolio'
function Project({ project, active }) {
  const dialog = useRef(null)
  const { category, name, description, tech, result, notes, url } = project
  return (
    <article className={active ? 'active' : ''}>
      <small>{category}</small>
      <h3>{name}</h3>
      <p>{description}</p>
      <div className="tags">
        {tech.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <mark>{result}</mark>
      <a
        href={url || '#' + name}
        onClick={(e) => {
          if (!url) {
            e.preventDefault()
            dialog.current.showModal()
          }
        }}
      >
        {url ? 'View project' : 'Project notes'} →
      </a>
      <dialog ref={dialog} aria-label={name + ' project notes'}>
        <h3>{name}</h3>
        <p>{notes}</p>
        <form method="dialog">
          <button className="btn">Close</button>
        </form>
      </dialog>
    </article>
  )
}
export default function Work({ active }) {
  return (
    <section className="wrap" id="work">
      <small>02 / Work · Sample projects</small>
      <h2>
        Selected apps<em>.</em>
      </h2>
      <div className="story">
        <div className="pin" aria-hidden="true">
          <div
            className="phone"
            style={{ color: active === 1 ? 'white' : '#101619' }}
          >
            <div className="glass">
              <Status />
              <div className={active === 0 ? 'screen active' : 'screen'}>
                <b>{projects[0].name}.</b>
                <div className="preview-row">
                  New arrivals<span>Bag (1)</span>
                </div>
                <div className="product">
                  <div className="bag">✳</div>
                </div>
                <b>Studio tote</b>
                <div className="preview-row">
                  Ocean blue<span>$48</span>
                </div>
                <br />
                <br />
                <div className="preview-row">
                  In bag · 1 item<span>$48</span>
                </div>
                <div className="buy">Checkout →</div>
              </div>
              <div
                className={active === 1 ? 'screen active' : 'screen'}
                style={{ background: '#17231d', color: 'white' }}
              >
                <b>{projects[1].name}</b>Today · 362 kcal
                <div className="ring">82%</div>
                8,200 of 10,000 steps
                <div className="bars">
                  {[38, 65, 42, 96, 73, 54, 82].map((n, i) => (
                    <i key={i} style={{ height: n + '%' }} />
                  ))}
                </div>
                <div className="preview-row">
                  {[...'MTWTFSS'].map((day, i) => (
                    <span key={i}>{day}</span>
                  ))}
                </div>
              </div>
              <div className={active === 2 ? 'screen active' : 'screen'}>
                <b>{projects[2].name}</b>
                <span className="face">AK</span>
                <span className="face">GM</span> Design crew{' '}
                <span style={{ color: 'green' }}>●</span>
                <div className="bubble">
                  How’s the new checkout coming along?
                </div>
                <div className="bubble">Ready to try! I cut out two steps.</div>
                <div className="bubble">
                  Just tested it. Love the quick pay option.
                </div>
                <div className="bubble">Shipping it today ✨</div>
                <div
                  style={{
                    background: '#eee',
                    padding: 11,
                    borderRadius: 20,
                    marginTop: 12,
                  }}
                >
                  <div className="preview-row">
                    ＋ Message…<span>↑</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          {projects.map((project, i) => (
            <Project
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
