import { useState } from "react"
import { aims, foundations, steps, visionPoints } from "../data.js"

const modes = [
  { id: "research", label: "Research vision" },
  { id: "development", label: "Scientific approach" },
]

function handleTabKeyDown(event, items, activeIndex, onSelect) {
  let nextIndex = null
  if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (activeIndex + 1) % items.length
  else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (activeIndex - 1 + items.length) % items.length
  else if (event.key === "Home") nextIndex = 0
  else if (event.key === "End") nextIndex = items.length - 1
  if (nextIndex === null) return
  event.preventDefault()
  onSelect(nextIndex)
  event.currentTarget.querySelectorAll('[role="tab"]')[nextIndex].focus()
}

export default function ResearchDevelopment() {
  const [mode, setMode] = useState("research")
  const [index, setIndex] = useState(0)
  const items = mode === "research" ? visionPoints : steps
  const current = items[index] ?? items[0]

  const chooseMode = (next) => {
    setMode(next)
    setIndex(0)
  }

  return (
    <>
    <section className="section section-navy research-section" id="research">
      <div className="wrap rd-intro">
        <header className="section-head" data-reveal>
          <p className="kicker">Research & Development</p>
          <h2>A longitudinal and multidimensional record of human intelligence.</h2>
          <p className="lede">
            Cognitive performance is not one measurement. The research vision is
            a structured body of human intelligence data, studied across
            dimensions and across time.
          </p>
        </header>
      </div>
      <div className="wrap principle-row research-foundations">
        {foundations.map((item) => (
          <article className={`foundation-card foundation-card--${item.id}`} key={item.id} data-reveal>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
      <div className="wrap band-follow">
        <div className="research-explorer-head" data-reveal="left">
          <p className="lede band-intro">
            {mode === "research"
              ? "How cognitive performance can be understood through several dimensions, and through records kept over time."
              : "From individual measurements to meaningful intelligence data. The approach is structured collection, organisation, and analysis."}
          </p>
          <div
            className="tabs"
            role="tablist"
            aria-label="Research vision and scientific approach"
            onKeyDown={(event) => handleTabKeyDown(event, modes, modes.findIndex((item) => item.id === mode), (next) => chooseMode(modes[next].id))}
          >
            {modes.map((item) => (
              <button
                key={item.id}
                id={`mode-${item.id}`}
                type="button"
                role="tab"
                aria-selected={mode === item.id}
                aria-controls="research-detail"
                tabIndex={mode === item.id ? 0 : -1}
                className={mode === item.id ? "is-on" : undefined}
                onClick={() => chooseMode(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="split-work" data-reveal="right">
          <div
            className="choice-list"
            role="tablist"
            aria-label={mode === "research" ? "Research directions" : "Development steps"}
            onKeyDown={(event) => handleTabKeyDown(event, items, index, setIndex)}
          >
            {items.map((item, i) => (
              <button
                key={item.title}
                id={`direction-${mode}-${i}`}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-controls="research-detail"
                tabIndex={i === index ? 0 : -1}
                className={i === index ? "choice is-on" : "choice"}
                onClick={() => setIndex(i)}
              >
                <span>{item.n ?? `0${i + 1}`}</span>
                {item.title}
              </button>
            ))}
          </div>
          <article
            id="research-detail"
            className="detail"
            key={`${mode}-${index}`}
            role="tabpanel"
            aria-labelledby={`direction-${mode}-${index}`}
            tabIndex={0}
            aria-live="polite"
          >
            <span className="detail-index" aria-hidden="true">
              {current.n ?? `0${index + 1}`}
            </span>
            <p className="kicker">{mode === "research" ? "Research vision" : "Scientific approach"}</p>
            <h3>{current.title}</h3>
            <p>{current.body}</p>
          </article>
        </div>
      </div>
      <div className="wrap framework-band" data-reveal>
        <p className="stat">26</p>
        <div>
          <h3>A structured approach of 26 primary parameters.</h3>
          <p>
            A proprietary framework of 26 defined primary parameters organises
            selected dimensions of cognitive performance. Observations can be
            recorded, analysed, and compared through one method. The aim is a
            meaningful record for scientific investigation, not a score on its own.
          </p>
          <p>
            Detailed parameter definitions, validation status, and any
            patent-related statement will be published only when the work has
            been scientifically patented and verified.
          </p>
        </div>
      </div>
    </section>
    <section
      className="section initiative-section"
      id="initiative"
      aria-labelledby="initiative-title"
    >
      <div className="wrap">
        <header className="section-head initiative-heading" data-reveal>
          <p className="kicker">Human intelligence data initiative</p>
          <h2 id="initiative-title">Structured records. Meaningful patterns.</h2>
          <p className="lede">
            Human intelligence cannot be understood from an isolated measurement.
            The initiative is an organised architecture for cognitive data:
            individual records, observations over time, and datasets that stay
            reliable, analysable, and responsibly held.
          </p>
        </header>
        <div className="initiative-grid">
          {aims.map((item, index) => (
            <article className={`initiative-card initiative-card--${index + 1}`} key={item.n} data-reveal>
              <span className="initiative-index" aria-hidden="true">{item.n}</span>
              <div className="initiative-card-content">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
        <blockquote className="pull" data-reveal>
          <p>
            The future of this research will be shaped by the questions that are
            asked, and by the quality, consistency, and depth of the data
            available to answer them.
          </p>
        </blockquote>
      </div>
    </section>
    </>
  )
}
