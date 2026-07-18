import { Link } from 'react-router-dom'
import {
  CONTACT_EMAIL,
  LINKTREE_LINK,
  NAV_LINKS,
  SOCIAL_LINKS,
  WHATSAPP_LINK,
} from '../data/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <span className="brand__text">
            Lauraedemy
            <small>Educational Consult</small>
          </span>
          <p>
            Online Science &amp; Mathematics tutoring and heritage language
            learning for children in the diaspora.
          </p>
        </div>

        <div className="site-footer__col">
          <h4>Explore</h4>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <h4>Get in touch</h4>
          <ul>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </li>
            <li>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                WhatsApp Us
              </a>
            </li>
            <li>
              <a href={LINKTREE_LINK} target="_blank" rel="noopener noreferrer">
                Linktree
              </a>
            </li>
          </ul>
          <div className="site-footer__social">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container">
          <p>
            &copy; {new Date().getFullYear()} Lauraedemy Educational Consult.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
