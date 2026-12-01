import { asset } from "../asset.js"
import { navLinks } from "../data.js"

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div data-reveal="left">
          <img
            className="footer-logo"
            src={asset("logo-full.png")}
            alt="LUMIVEX NEURA LABS. Illuminating the Future Intelligence."
            loading="lazy"
            decoding="async"
          />
          <p className="footer-tag">Researching intelligence. Structuring knowledge. Advancing science.</p>
        </div>
        <nav aria-label="Footer" data-reveal="up">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href="#join">Join the community</a>
          <a href="#participate">Be a part of research</a>
          <a href="#explore">Explore</a>
        </nav>
        <p className="footer-note" data-reveal="right">
          LUMIVEX NEURA LABS is the scientific research arm of Aaruchudar. Research
          data is handled with informed consent, privacy, confidentiality, and a
          stated purpose. Notes sent from this preview stay in the browser until a
          form endpoint is connected.
        </p>
      </div>
    </footer>
  )
}
