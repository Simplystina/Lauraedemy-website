import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { HEADER_NAV_LINKS } from '../data/site'
import WhatsAppButton from './WhatsAppButton'
import logoImg from '../assets/lauraedemy-logo.jpg'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <img
            src={logoImg}
            alt="Lauraedemy Educational Consult Logo"
            className="brand__logo"
          />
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
