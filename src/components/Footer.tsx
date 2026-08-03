import { useState } from 'react'
import { Link } from 'react-router-dom'
import logoImg from '../assets/lauraedemy-logo.jpg'
import {
  CONTACT_EMAIL,
  LINKTREE_LINK,
  WHATSAPP_LINK,
  INSTAGRAM_LINK,
  FACEBOOK_LINK,
  LINKEDIN_LINK,
} from '../data/site'
import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const { language, setLanguage, t } = useLanguage()
  const [langOpen, setLangOpen] = useState(false)

  return (
    <footer className="w-full bg-brown text-[#FAF6F0] py-12 md:py-16 border-t border-white/10">
      <div className="w-full px-6 md:px-12 lg:px-16">
        
        {/* TOP ROW: Logo & Tagline */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/15">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logoImg}
              alt="Lauraedemy Logo"
              className="w-10 h-10 rounded-xl object-contain shadow-md border border-white/20 group-hover:scale-105 transition-transform bg-white"
            />
            <div className="flex flex-col">
              <span className="font-extrabold font-heading text-xl text-white leading-tight">
                Lauraedemy
              </span>
              <span className="text-[11px] font-semibold text-gold tracking-wide uppercase">
                Educational Consult
              </span>
            </div>
          </Link>

          <p className="text-xs sm:text-sm text-stone-300 font-medium max-w-md text-left md:text-right leading-relaxed">
            {t('footer_tagline')}
          </p>
        </div>

        {/* MIDDLE GRID: 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 py-10 border-b border-white/15">
          
          {/* Col 1: Company */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
              {t('footer_company')}
            </h4>
            <ul className="space-y-2.5 text-xs font-medium text-stone-300">
              <li>
                <Link to="/about" className="hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-gold transition-colors">
                  Our Programs
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-gold transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/why-us" className="hover:text-gold transition-colors">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="hover:text-gold transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold transition-colors">
                  {t('nav_contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
              {t('footer_navigation')}
            </h4>
            <ul className="space-y-2.5 text-xs font-medium text-stone-300">
              <li>
                <Link to="/programs" className="hover:text-gold transition-colors">
                  Science &amp; Mathematics
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-gold transition-colors">
                  Heritage Languages
                </Link>
              </li>
              <li>
                <Link to="/consultation" className="hover:text-gold transition-colors">
                  {t('nav_consultation')}
                </Link>
              </li>
              <li>
                <Link to="/tutors" className="hover:text-gold transition-colors">
                  Our Tutors
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-gold transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
              {t('footer_contact')}
            </h4>
            <ul className="space-y-3 text-xs font-medium text-stone-300">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-white/10 text-gold flex items-center justify-center shrink-0 border border-white/15">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="truncate">{CONTACT_EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-white/10 text-gold flex items-center justify-center shrink-0 border border-white/15">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <span>WhatsApp Admissions</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-white/10 text-gold flex items-center justify-center shrink-0 border border-white/15">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span>{t('footer_location')}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Language Switcher & Social Icons */}
          <div className="lg:col-span-3 flex flex-col items-start lg:items-end justify-between gap-6">
            
            {/* Custom Interactive Dropdown Menu (No HTML select tag) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 transition-all text-xs font-bold text-white shadow-xs cursor-pointer"
                aria-haspopup="true"
                aria-expanded={langOpen}
              >
                <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <span>{language === 'en' ? 'English' : 'Deutsch'}</span>
                <span className={`text-[10px] text-gold transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>

              {/* Custom Popup Menu */}
              {langOpen && (
                <div className="absolute right-0 bottom-full mb-2 w-36 bg-[#2c1a0e] backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl p-1.5 z-50 flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setLanguage('en')
                      setLangOpen(false)
                    }}
                    className={`flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      language === 'en'
                        ? 'bg-gold text-brown'
                        : 'text-stone-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>English</span>
                    {language === 'en' && <span className="text-brown font-extrabold text-xs">✓</span>}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLanguage('de')
                      setLangOpen(false)
                    }}
                    className={`flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      language === 'de'
                        ? 'bg-gold text-brown'
                        : 'text-stone-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>Deutsch</span>
                    {language === 'de' && <span className="text-brown font-extrabold text-xs">✓</span>}
                  </button>
                </div>
              )}
            </div>

            {/* Social Icon Square Buttons */}
            <div className="flex items-center gap-2">
              <a
                href={LINKEDIN_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gold hover:text-brown border border-white/15 text-stone-200 flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>

              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gold hover:text-brown border border-white/15 text-stone-200 flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              <a
                href={FACEBOOK_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gold hover:text-brown border border-white/15 text-stone-200 flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              <a
                href={LINKTREE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Linktree"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gold hover:text-brown border border-white/15 text-stone-200 flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13.511 5.853l3.99-3.99a.75.75 0 00-1.061-1.061l-4.44 4.44V.75a.75.75 0 00-1.5 0v4.492l-4.44-4.44a.75.75 0 00-1.061 1.061l3.99 3.99L4.5 10.355a.75.75 0 001.06 1.06l3.94-3.94v5.525H4.5a.75.75 0 000 1.5h5v5.25a.75.75 0 001.5 0v-5.25h5a.75.75 0 000-1.5h-5V7.475l3.94 3.94a.75.75 0 001.06-1.06l-4.489-4.502z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* BOTTOM ROW: Copyright & Legal Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs font-medium text-stone-400">
          <p className="m-0">
            &copy; {new Date().getFullYear()} Lauraedemy Educational Consult. {t('footer_rights')}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="hover:text-gold transition-colors">
              {t('footer_terms')}
            </Link>
            <Link to="/privacy" className="hover:text-gold transition-colors">
              {t('footer_privacy')}
            </Link>
            <Link to="/privacy" className="hover:text-gold transition-colors">
              {t('footer_cookies')}
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}
