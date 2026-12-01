import { explore } from "../data.js"
import { ArrowUpRight } from "lucide-react"

export default function Explore() {
  return (
    <section className="section" id="explore">
      <div className="wrap">
        <header className="section-head" data-reveal="left">
          <p className="kicker">Explore</p>
          <h2>Research, writing, and contact.</h2>
          <p className="lede">
            Scientific perspectives, published writing, and a direct way to reach
            the lab.
          </p>
        </header>
        <div className="explore-grid">
          {explore.map((item) => {
            const Tag = item.href ? "a" : "article"
            return (
              <Tag className="explore-card" href={item.href} key={item.title} data-reveal>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <span>
                  {item.action}
                  {item.href && <ArrowUpRight aria-hidden="true" size={17} />}
                </span>
              </Tag>
            )
          })}
        </div>
      </div>
    </section>
  )
}
