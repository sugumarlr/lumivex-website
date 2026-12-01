import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { asset } from "../asset.js"
import { navLinks } from "../data.js"

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeLink, setActiveLink] = useState("")
  const menuRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const current = navLinks.reduce((active, link) => {
        const section = document.querySelector(link.href)
        return section && section.getBoundingClientRect().top <= 120 ? link.href : active
      }, "")
      setActiveLink((active) => (active === current ? active : current))
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false)
    }
    const onPointerDown = (event) => {
      if (menuRef.current?.contains(event.target) || toggleRef.current?.contains(event.target)) return
      setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("resize", onResize)
    if (open) document.addEventListener("pointerdown", onPointerDown)
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("resize", onResize)
      document.removeEventListener("pointerdown", onPointerDown)
      document.body.style.overflow = ""
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={scrolled || open ? "site-header is-scrolled" : "site-header"}>
      <div className="wrap header-bar">
        <a className="logo" href="#top" onClick={close} aria-label="LUMIVEX NEURA LABS">
          <img src={asset("logo-mark.png")} alt="" />
          <span className="logo-name">
            <span>
              LUMIVE<span className="logo-x">X</span>
            </span>
            <span className="logo-labs">NEURA LABS</span>
          </span>
        </a>
        <div className="header-end">
          <nav ref={menuRef} id="site-menu" className={open ? "nav-panel is-open" : "nav-panel"}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveLink(link.href)
                  close()
                }}
                aria-current={activeLink === link.href ? "location" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a className="btn btn-primary nav-cta" href="#join" onClick={close}>
            Join
            <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
            <span>{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
