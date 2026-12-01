import { useEffect } from "react"
import About from "./components/About.jsx"
import Community from "./components/Community.jsx"
import Explore from "./components/Explore.jsx"
import Footer from "./components/Footer.jsx"
import Header from "./components/Header.jsx"
import Hero from "./components/Hero.jsx"
import Join from "./components/Join.jsx"
import ResearchDevelopment from "./components/ResearchDevelopment.jsx"

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]")

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0, rootMargin: "160px 0px" },
    )

    let frame = 0
    const revealNearby = () => {
      if (frame) return

      frame = window.requestAnimationFrame(() => {
        frame = 0
        elements.forEach((element) => {
          if (element.classList.contains("is-visible")) return

          const bounds = element.getBoundingClientRect()
          if (bounds.top <= window.innerHeight + 160 && bounds.bottom >= -160) {
            element.classList.add("is-visible")
            observer.unobserve(element)
          }
        })
      })
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState !== "visible") return
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
      revealNearby()
    }

    elements.forEach((element) => observer.observe(element))
    window.addEventListener("scroll", revealNearby, { passive: true })
    window.addEventListener("resize", revealNearby)
    document.addEventListener("visibilitychange", handleVisibilityChange)
    revealNearby()

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", revealNearby)
      window.removeEventListener("resize", revealNearby)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <Header />
      <main id="content">
        <Hero />
        <About />
        <ResearchDevelopment />
        <Community />
        <Join />
        <Explore />
      </main>
      <Footer />
    </>
  )
}
