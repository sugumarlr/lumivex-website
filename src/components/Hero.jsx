import { useState } from "react"
import { asset } from "../asset.js"
import { ArrowUpRight } from "lucide-react"

export default function Hero() {
  const [autoplay] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches)

  return (
    <section className="hero" id="top">
      <figure className="hero-art" data-reveal="image">
        <div className="hero-art-glow" aria-hidden="true" />
        <video
          className="hero-photo"
          autoPlay={autoplay}
          muted
          loop
          playsInline
          preload={autoplay ? "metadata" : "none"}
          aria-hidden="true"
        >
          <source src={asset("hero-lab.mp4")} type="video/mp4" />
        </video>
        <figcaption className="hero-art-caption">
          <span>Research focus</span>
          <strong>Human intelligence</strong>
          <span className="hero-art-line" aria-hidden="true" />
          <span className="hero-art-pill">Neuroscience <i /> Data <i /> Cognition</span>
        </figcaption>
      </figure>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-enter hero-enter-1">LUMIVEX NEURA LABS <span>·</span> Research arm of Aaruchudar</p>
          <h1 className="hero-heading">
            <span>Advancing the</span>
            <span>science of human</span>
            <span>intelligence.</span>
          </h1>
          <p className="manifesto hero-enter hero-enter-3">
            Science is the foundation. Data is the language. Human intelligence is the focus.
          </p>
          <p className="lede hero-enter hero-enter-4">
            LUMIVEX NEURA LABS is the research and scientific development arm of
            Aaruchudar. The lab studies human intelligence through neuroscience,
            structured data, and continuous research: how cognition functions,
            develops, and changes.
          </p>
          <div className="hero-actions hero-enter hero-enter-5">
            <a className="btn btn-gold" href="#research">
              Explore our research <ArrowUpRight aria-hidden="true" size={17} />
            </a>
            <a className="btn btn-line" href="#join">
              Join our research community <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
