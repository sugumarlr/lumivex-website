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
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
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
