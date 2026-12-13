import { roles } from '../portfolio'
export default function Experience() {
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
