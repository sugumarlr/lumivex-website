import { useState } from "react"
import { asset } from "../asset.js"
import { disciplines, objectives } from "../data.js"

export default function Community() {
  const [index, setIndex] = useState(0)
  const current = disciplines[index]

  return (
    <section className="section" id="community">
      <div className="wrap">
        <div className="community-intro">
          <header className="section-head" data-reveal="left">
            <p className="kicker">Research community</p>
            <h2>Different disciplines. One scientific direction.</h2>
            <p className="lede">
              Scientific progress rarely comes from one discipline alone. The lab
              brings together neuroscientists, researchers, writers, data
              professionals, and technology specialists around a structured account
              of human cognitive performance. Select a discipline to see the work it holds.
            </p>
          </header>
          <figure className="shot" data-reveal="image">
            <img
              src={asset("research-community.jpg")}
              alt="Three researchers in conversation around a table in a bright lab."
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
        <div className="discipline-layout" data-reveal="up">
          <div className="chips" role="group" aria-label="Research disciplines">
            {disciplines.map((item, i) => (
              <button
                key={item.title}
                type="button"
                className={i === index ? "chip is-on" : "chip"}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              >
                <span className="chip-index" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{item.title}</span>
              </button>
            ))}
          </div>
          <article className="detail discipline-detail" key={current.title} aria-live="polite">
            <span className="discipline-count" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="kicker">Discipline</p>
            <h3>{current.title}</h3>
            <p>{current.body}</p>
          </article>
        </div>
        <div className="objective-band">
          <div className="objective-layout">
            <header className="section-head objective-intro" data-reveal="left">
              <p className="kicker">Long-term objective</p>
              <h2>A scientific data foundation for human intelligence research.</h2>
              <p className="lede">
                A future in which human cognitive information can be recorded,
                studied, and understood through high-quality scientific datasets.
                The lab’s direction includes:
              </p>
            </header>
            <ul className="objective-list" data-reveal="right">
              {objectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <blockquote className="pull objective-quote" data-reveal>
            <p>
              Responsible research, consistent documentation, and continuous
              knowledge development, in contribution to the wider scientific
              understanding of human intelligence.
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
