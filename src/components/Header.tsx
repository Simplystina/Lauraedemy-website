import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { HEADER_NAV_LINKS } from '../data/site'
import WhatsAppButton from './WhatsAppButton'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark" aria-hidden="true">
            {/* Graduation-cap mark — swap for the real logo file once supplied */}
            <svg viewBox="0 0 48 48" width="34" height="34">
              <path
                d="M24 6 2 16l22 10 18-8.2V28h3V16Z"
                fill="currentColor"
              />
              <path
                d="M10 22.5V32c0 3.5 6.3 8 14 8s14-4.5 14-8v-9.5l-14 6.4Z"
                fill="currentColor"
                opacity="0.75"
              />
            </svg>
          </span>
          <span className="brand__text">
            Lauraedemy
            <small>Educational Consult</small>
          </span>
        </NavLink>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`site-nav ${open ? 'is-open' : ''}`}>
          <ul>
            {HEADER_NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => (isActive ? 'is-active' : '')}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="site-nav__cta">
            <WhatsAppButton />
          </div>
        </nav>
      </div>
    </header>
  )
}
