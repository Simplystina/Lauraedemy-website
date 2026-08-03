import { useState, type ChangeEvent, type FormEvent } from 'react'
import {
  CONTACT_EMAIL,
  LINKTREE_LINK,
  CALENDLY_LINK,
  WHATSAPP_LINK,
  INSTAGRAM_LINK,
  FACEBOOK_LINK,
  LINKEDIN_LINK,
} from '../data/site'

const PROGRAM_OPTIONS = ['Science', 'Mathematics', 'Heritage Language']

type SummerProgramChoice = 'Yes' | 'No'
type FormStatus = 'idle' | 'sending' | 'success' | 'error'
type ContactTab = 'calendly' | 'form'

interface ContactFormState {
  parentName: string
  email: string
  whatsapp: string
  country: string
  childAge: string
  programs: string[]
  summerProgram: SummerProgramChoice
  subjectLanguage: string
  preferredTime: string
  message: string
}

const initialState: ContactFormState = {
  parentName: '',
  email: '',
  whatsapp: '',
  country: '',
  childAge: '',
  programs: [],
  summerProgram: 'No',
  subjectLanguage: '',
  preferredTime: '',
  message: '',
}

export default function Contact() {
  const [activeTab, setActiveTab] = useState<ContactTab>('calendly')
  const [form, setForm] = useState<ContactFormState>(initialState)
  const [status, setStatus] = useState<FormStatus>('idle')

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function toggleProgram(program: string) {
    setForm((f) => ({
      ...f,
      programs: f.programs.includes(program)
        ? f.programs.filter((p) => p !== program)
        : [...f.programs, program],
    }))
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!accessKey) {
      setStatus('error')
      return
    }

    setStatus('sending')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: 'New enquiry from Lauraedemy website',
          from_name: form.parentName,
          "Parent's Name": form.parentName,
          Email: form.email,
          'WhatsApp Number': form.whatsapp,
          'Country/Location': form.country,
          "Child's Age/Class/Year": form.childAge,
          'Program of Interest': form.programs.join(', '),
          'Summer Program': form.summerProgram,
          'Subject/Language Needed': form.subjectLanguage,
          'Preferred Class Time': form.preferredTime,
          Message: form.message,
        }),
      })

      const data = await res.json()

      if (data.success) {
        setStatus('success')
        setForm(initialState)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <section className="py-16 md:py-24 bg-(--bg) relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* LEFT COLUMN: Inspired by Reference Image */}
            <div className="lg:col-span-5 pt-2">
              {/* Eyebrow Pill Badge */}
              <span className="inline-block px-4 py-1.5 rounded-full border border-gold text-xs font-bold text-gold mb-6 bg-gold/10">
                Contact Us
              </span>

              {/* Main Heading */}
              <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-(--text) mb-4 leading-tight">
                We're Here <br />
                to Help!
              </h2>

              {/* Subtitle */}
              <p className="text-sm text-(--text-soft) leading-relaxed mb-8">
                Have questions or need assistance? Contact us at Lauraedemy for academic guidance, Science &amp; Mathematics support, or Heritage Language learning for your child.
              </p>

              {/* 3 Contact Info Items */}
              <div className="space-y-6">
                {/* Item 1: Chat with Us */}
                <div className="flex items-start gap-4 p-2">
                  <div className="w-12 h-12 rounded-2xl border border-[rgba(59,36,21,0.15)] bg-(--bg-alt) text-brown flex items-center justify-center shrink-0 shadow-sm">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-bold font-heading text-(--text) mb-1">
                      Chat with Us
                    </h3>
                    <p className="text-xs text-(--text-soft) leading-relaxed mb-2">
                      Quick response on WhatsApp — we will respond within a few hours.
                    </p>
                    <a
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-whatsapp text-white text-xs font-bold shadow hover:bg-[#1ebd59] transition-colors mt-1"
                    >
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.15 4.199 4.256-1.116z"/>
                      </svg>
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* Item 2: Email Us */}
                <div className="flex items-start gap-4 p-2">
                  <div className="w-12 h-12 rounded-2xl border border-[rgba(59,36,21,0.15)] bg-(--bg-alt) text-brown flex items-center justify-center shrink-0 shadow-sm">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-bold font-heading text-(--text) mb-1">
                      Email Support
                    </h3>
                    <p className="text-xs text-(--text-soft) leading-relaxed">
                      Write to us anytime for detailed enquiries:
                    </p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-xs font-bold text-gold hover:underline block mt-1"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                {/* Item 3: Visit / Global Online */}
                <div className="flex items-start gap-4 p-2">
                  <div className="w-12 h-12 rounded-2xl border border-[rgba(59,36,21,0.15)] bg-(--bg-alt) text-brown flex items-center justify-center shrink-0 shadow-sm">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a2.5 2.5 0 002.5-2.5V7a2 2 0 00-2-2h-1.5a2.5 2.5 0 01-2.5-2.5V3" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-bold font-heading text-(--text) mb-1">
                      Online Worldwide
                    </h3>
                    <p className="text-xs text-(--text-soft) leading-relaxed">
                      Serving families across the UK, Germany, Mainland Europe, and the Global Diaspora.
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels List */}
              <div className="mt-8 pt-6 border-t border-[rgba(59,36,21,0.08)]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gold mb-3">
                  Follow Our Social Channels
                </h4>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={INSTAGRAM_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-(--bg-alt) border border-[rgba(59,36,21,0.12)] text-(--text) hover:border-gold hover:bg-gold/10 transition-all duration-300 text-xs font-semibold"
                  >
                    <svg className="w-3.5 h-3.5 text-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    <span>Instagram</span>
                  </a>
                  <a
                    href={FACEBOOK_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-(--bg-alt) border border-[rgba(59,36,21,0.12)] text-(--text) hover:border-gold hover:bg-gold/10 transition-all duration-300 text-xs font-semibold"
                  >
                    <svg className="w-3.5 h-3.5 text-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    <span>Facebook</span>
                  </a>
                  <a
                    href={LINKEDIN_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-(--bg-alt) border border-[rgba(59,36,21,0.12)] text-(--text) hover:border-gold hover:bg-gold/10 transition-all duration-300 text-xs font-semibold"
                  >
                    <svg className="w-3.5 h-3.5 text-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={LINKTREE_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-(--bg-alt) border border-[rgba(59,36,21,0.12)] text-(--text) hover:border-gold hover:bg-gold/10 transition-all duration-300 text-xs font-semibold"
                  >
                    <svg className="w-3.5 h-3.5 text-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M13.511 5.853l3.99-3.99a.75.75 0 00-1.061-1.061l-4.44 4.44V.75a.75.75 0 00-1.5 0v4.492l-4.44-4.44a.75.75 0 00-1.061 1.061l3.99 3.99L4.5 10.355a.75.75 0 001.06 1.06l3.94-3.94v5.525H4.5a.75.75 0 000 1.5h5v5.25a.75.75 0 001.5 0v-5.25h5a.75.75 0 000-1.5h-5V7.475l3.94 3.94a.75.75 0 001.06-1.06l-4.489-4.502z"/></svg>
                    <span>Linktree</span>
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Tab Switcher + Calendly / Form View */}
            <div className="lg:col-span-7">
              {/* Tab Toggle Buttons */}
              <div className="flex items-center gap-3 mb-6 p-1.5 rounded-2xl bg-(--bg-alt) border border-[rgba(59,36,21,0.12)]">
                <button
                  type="button"
                  onClick={() => setActiveTab('calendly')}
                  className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs transition-all duration-300 flex items-center justify-center gap-2 ${
                    activeTab === 'calendly'
                      ? 'bg-gold text-brown shadow-md'
                      : 'text-(--text-soft) hover:text-(--text)'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>1. Schedule on Calendly</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('form')}
                  className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs transition-all duration-300 flex items-center justify-center gap-2 ${
                    activeTab === 'form'
                      ? 'bg-gold text-brown shadow-md'
                      : 'text-(--text-soft) hover:text-(--text)'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  <span>2. Written Enquiry Form</span>
                </button>
              </div>

              {/* VIEW 1: CALENDLY EMBEDDED SCHEDULER */}
              {activeTab === 'calendly' && (
                <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-xl border border-[rgba(59,36,21,0.12)]">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-stone-100">
                    <div>
                      <h3 className="text-lg font-bold font-heading text-brown">
                        Select a Consultation Date &amp; Time
                      </h3>
                      <p className="text-xs text-stone-500">
                        Pick an available slot directly on Calendly below.
                      </p>
                    </div>
                    <a
                      href={CALENDLY_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-gold text-brown text-xs font-bold shadow hover:opacity-90 transition-opacity whitespace-nowrap"
                    >
                      Open Fullscreen ↗
                    </a>
                  </div>

                  {/* Calendly Iframe Container */}
                  <div className="w-full rounded-2xl overflow-hidden min-h-160 bg-stone-50 border border-stone-200">
                    <iframe
                      src={`${CALENDLY_LINK}?hide_landing_page_details=1&hide_gdpr_banner=1&primary_color=3b2415`}
                      width="100%"
                      height="650"
                      frameBorder="0"
                      title="Schedule a Parent Consultation on Calendly"
                      className="w-full min-h-160"
                    />
                  </div>
                </div>
              )}

              {/* VIEW 2: WRITTEN ENQUIRY FORM */}
              {activeTab === 'form' && (
                <form className="card form-grid shadow-xl border border-[rgba(59,36,21,0.12)]" onSubmit={handleSubmit}>
                  <div className="form-field">
                    <label htmlFor="parentName">Parent's Name</label>
                    <input
                      id="parentName"
                      name="parentName"
                      required
                      value={form.parentName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="whatsapp">WhatsApp Number</label>
                    <input
                      id="whatsapp"
                      name="whatsapp"
                      required
                      value={form.whatsapp}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="country">Country/Location</label>
                    <input
                      id="country"
                      name="country"
                      required
                      value={form.country}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="childAge">Child's Age/Class/Year</label>
                    <input
                      id="childAge"
                      name="childAge"
                      value={form.childAge}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="preferredTime">Preferred Class Time</label>
                    <input
                      id="preferredTime"
                      name="preferredTime"
                      value={form.preferredTime}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-field form-field--full">
                    <label>Program of Interest</label>
                    <div className="checkbox-group">
                      {PROGRAM_OPTIONS.map((p) => (
                        <label key={p}>
                          <input
                            type="checkbox"
                            checked={form.programs.includes(p)}
                            onChange={() => toggleProgram(p)}
                          />
                          {p}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="form-field form-field--full">
                    <label>Summer Program?</label>
                    <div className="radio-group">
                      <label>
                        <input
                          type="radio"
                          name="summerProgram"
                          value="Yes"
                          checked={form.summerProgram === 'Yes'}
                          onChange={handleChange}
                        />
                        Yes
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="summerProgram"
                          value="No"
                          checked={form.summerProgram === 'No'}
                          onChange={handleChange}
                        />
                        No
                      </label>
                    </div>
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="subjectLanguage">Subject/Language Needed</label>
                    <input
                      id="subjectLanguage"
                      name="subjectLanguage"
                      value={form.subjectLanguage}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="message">Message/Additional Details</label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-field--full">
                    <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                      {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
                    </button>

                    {status === 'success' && (
                      <p className="form-status form-status--success">
                        Thank you! Your enquiry has been sent — we'll be in touch soon.
                      </p>
                    )}
                    {status === 'error' && (
                      <p className="form-status form-status--error">
                        {accessKey
                          ? "Something went wrong sending your enquiry. Please try again, or reach us directly on WhatsApp or email."
                          : 'The enquiry form isn\'t fully set up yet — please reach us directly on WhatsApp or email for now.'}
                      </p>
                    )}
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
