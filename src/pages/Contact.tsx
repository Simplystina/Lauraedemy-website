import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import Button from '../components/Button'
import {
  CONTACT_EMAIL,
  CALENDLY_LINK,
  WHATSAPP_LINK,
} from '../data/site'

const PROGRAM_OPTIONS = ['Science', 'Mathematics', 'Heritage Language']

type SummerProgramChoice = 'Yes' | 'No'
type FormStatus = 'idle' | 'sending' | 'success' | 'error'
type Reveal = 'calendly' | 'form'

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
  const [revealed, setRevealed] = useState<Reveal>('form')
  const [form, setForm] = useState<ContactFormState>(initialState)
  const [status, setStatus] = useState<FormStatus>('idle')
  const panelRef = useRef<HTMLDivElement>(null)

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

  function select(which: Reveal) {
    setRevealed(which)
    window.setTimeout(() => {
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 60)
  }

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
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
      {/* ══════════ HERO: intent + options (left) / live form or calendly (right) ══════════ */}
      <section className="py-14 sm:py-20 lg:py-24" style={{ background: 'var(--bg)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* LEFT: pitch + the two ways to connect, together */}
            <div className="lg:col-span-5">
              <span className="eyebrow">Let's Talk About Your Child's Learning</span>
              <h1 className="font-heading font-extrabold leading-tight" style={{ color: 'var(--text)', fontSize: 'clamp(1.9rem, 2.5vw + 1.2rem, 2.75rem)', marginBottom: 20 }}>
                Let's find the right learning path for your child.
              </h1>
              <p style={{ color: 'var(--text-soft)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: 16 }}>
                Whether you're exploring personalised tutoring, heritage language learning, or
                simply want to understand where your child could benefit most, we'd love to
                hear from you.
              </p>
              <p style={{ color: 'var(--accent)', fontSize: '0.95rem', fontWeight: 600, marginBottom: 36 }}>
                No pressure. Just a conversation about what your child needs.
              </p>

              <h2 style={{ fontSize: '1.1rem', marginBottom: 4 }}>How would you like to connect?</h2>
              <p style={{ color: 'var(--text-soft)', fontSize: '0.85rem', marginBottom: 20 }}>
                Choose an option — it'll open right alongside, no scrolling needed.
              </p>

              <button
                type="button"
                onClick={() => select('calendly')}
                className="w-full text-left group"
                style={{
                  padding: '18px 20px',
                  borderRadius: 16,
                  marginBottom: 12,
                  background: revealed === 'calendly' ? 'var(--bg-alt)' : 'transparent',
                  border: `1px solid ${revealed === 'calendly' ? 'var(--accent)' : 'rgba(59,36,21,0.12)'}`,
                }}
              >
                <span style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--accent)', marginBottom: 4 }}>
                  01 — BOOK A CONSULTATION
                </span>
                <span style={{ display: 'block', fontWeight: 700, marginBottom: 2 }}>Prefer to talk things through?</span>
                <span style={{ display: 'block', color: 'var(--text-soft)', fontSize: '0.85rem' }}>
                  Schedule a consultation at a time that works for you.
                </span>
              </button>

              <button
                type="button"
                onClick={() => select('form')}
                className="w-full text-left group"
                style={{
                  padding: '18px 20px',
                  borderRadius: 16,
                  background: revealed === 'form' ? 'var(--bg-alt)' : 'transparent',
                  border: `1px solid ${revealed === 'form' ? 'var(--accent)' : 'rgba(59,36,21,0.12)'}`,
                }}
              >
                <span style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--accent)', marginBottom: 4 }}>
                  02 — SEND AN ENQUIRY
                </span>
                <span style={{ display: 'block', fontWeight: 700, marginBottom: 2 }}>Have a question first?</span>
                <span style={{ display: 'block', color: 'var(--text-soft)', fontSize: '0.85rem' }}>
                  Send us a message and we'll get back to you with the information you need.
                </span>
              </button>
            </div>

            {/* RIGHT: the live panel — form or calendly, always in view */}
            <div className="lg:col-span-7" ref={panelRef} style={{ scrollMarginTop: 24 }}>
              <div style={{ marginBottom: 20 }}>
                <span className="eyebrow" style={{ marginBottom: 6 }}>
                  {revealed === 'calendly' ? 'Step 2 — Schedule Your Time' : 'Step 2 — Your Details'}
                </span>
                <h2 className="font-heading font-bold" style={{ margin: 0, fontSize: '1.4rem', color: 'var(--text)' }}>
                  {revealed === 'calendly' ? 'Book Your Consultation' : 'Send Us Your Enquiry'}
                </h2>
              </div>

              {revealed === 'calendly' && (
                <div className="rounded-3xl overflow-hidden" style={{ background: '#fff', border: '1px solid rgba(59,36,21,0.12)', boxShadow: '0 20px 45px rgba(59,36,21,0.1)', padding: 12 }}>
                  <div className="w-full rounded-2xl overflow-hidden" style={{ minHeight: 560, background: '#fafafa' }}>
                    <iframe
                      src={`${CALENDLY_LINK}?hide_landing_page_details=1&hide_gdpr_banner=1&primary_color=3b2415`}
                      width="100%"
                      height="560"
                      frameBorder="0"
                      title="Schedule a Parent Consultation on Calendly"
                      className="w-full"
                      style={{ minHeight: 560 }}
                    />
                  </div>
                </div>
              )}

              {revealed === 'form' && (
                <form className="card form-grid" style={{ boxShadow: '0 20px 45px rgba(59,36,21,0.1)' }} onSubmit={handleSubmit}>
                  <div className="form-field">
                    <label htmlFor="parentName">Parent's Name</label>
                    <input id="parentName" name="parentName" required value={form.parentName} onChange={handleChange} />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Email Address</label>
                    <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} />
                  </div>
                  <div className="form-field">
                    <label htmlFor="whatsapp">WhatsApp Number</label>
                    <input id="whatsapp" name="whatsapp" required value={form.whatsapp} onChange={handleChange} />
                  </div>
                  <div className="form-field">
                    <label htmlFor="country">Country/Location</label>
                    <input id="country" name="country" required value={form.country} onChange={handleChange} />
                  </div>
                  <div className="form-field">
                    <label htmlFor="childAge">Child's Age/Class/Year</label>
                    <input id="childAge" name="childAge" value={form.childAge} onChange={handleChange} />
                  </div>
                  <div className="form-field">
                    <label htmlFor="preferredTime">Preferred Class Time</label>
                    <input id="preferredTime" name="preferredTime" value={form.preferredTime} onChange={handleChange} />
                  </div>

                  <div className="form-field form-field--full">
                    <label>Program of Interest</label>
                    <div className="checkbox-group">
                      {PROGRAM_OPTIONS.map((p) => (
                        <label key={p}>
                          <input type="checkbox" checked={form.programs.includes(p)} onChange={() => toggleProgram(p)} />
                          {p}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="form-field form-field--full">
                    <label>Summer Program?</label>
                    <div className="radio-group">
                      <label>
                        <input type="radio" name="summerProgram" value="Yes" checked={form.summerProgram === 'Yes'} onChange={handleChange} />
                        Yes
                      </label>
                      <label>
                        <input type="radio" name="summerProgram" value="No" checked={form.summerProgram === 'No'} onChange={handleChange} />
                        No
                      </label>
                    </div>
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="subjectLanguage">Subject/Language Needed</label>
                    <input id="subjectLanguage" name="subjectLanguage" value={form.subjectLanguage} onChange={handleChange} />
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="message">Message/Additional Details</label>
                    <textarea id="message" name="message" value={form.message} onChange={handleChange} />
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
                          ? 'Something went wrong sending your enquiry. Please try again, or reach us directly on WhatsApp or email.'
                          : "The enquiry form isn't fully set up yet — please reach us directly on WhatsApp or email for now."}
                      </p>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ CONTACT METHODS ══════════ */}
      <section className="section">
        <div className="container section-title">
          <h2>Choose What Works Best for You</h2>
        </div>

        <div className="max-w-4xl mx-auto px-6" style={{ display: 'grid', gap: 0 }}>
          {/* WhatsApp */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8" style={{ padding: '28px 0', borderBottom: '1px solid rgba(59,36,21,0.08)' }}>
            <div style={{ flexShrink: 0, width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-alt)', color: 'var(--accent)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.15 4.199 4.256-1.116z"/></svg>
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.05rem', marginBottom: 4 }}>Quick questions? We're happy to chat.</h3>
              <p style={{ color: 'var(--text-soft)', fontSize: '0.9rem', margin: 0 }}>For quick support, questions, and initial enquiries.</p>
            </div>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ flexShrink: 0, whiteSpace: 'nowrap' }}>
              Chat on WhatsApp
            </a>
          </div>

          {/* Email */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8" style={{ padding: '28px 0', borderBottom: '1px solid rgba(59,36,21,0.08)' }}>
            <div style={{ flexShrink: 0, width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-alt)', color: 'var(--accent)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.05rem', marginBottom: 4 }}>Prefer to write to us?</h3>
              <p style={{ color: 'var(--text-soft)', fontSize: '0.9rem', margin: 0 }}>
                For detailed enquiries, registration questions, or anything you'd like to explain in writing —{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--accent)', fontWeight: 600 }}>{CONTACT_EMAIL}</a>
              </p>
            </div>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-outline" style={{ flexShrink: 0, whiteSpace: 'nowrap' }}>
              Send an Email
            </a>
          </div>

          {/* Consultation */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8" style={{ padding: '28px 0' }}>
            <div style={{ flexShrink: 0, width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-alt)', color: 'var(--accent)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.05rem', marginBottom: 4 }}>Ready to explore your child's options?</h3>
              <p style={{ color: 'var(--text-soft)', fontSize: '0.9rem', margin: 0 }}>
                Book a consultation and let's talk about the learning experience that would
                best support your child.
              </p>
            </div>
            <Button onClick={() => select('calendly')} variant="primary" style={{ flexShrink: 0, whiteSpace: 'nowrap' }}>
              Book a Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* ══════════ WHERE WE SUPPORT FAMILIES ══════════ */}
      <section className="section section--alt">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 32, alignItems: 'center', maxWidth: 920 }}>
          <div className="grid grid-2" style={{ alignItems: 'center', gap: 40 }}>
            <div>
              <h2 style={{ marginBottom: 12 }}>Learning Support, Wherever You Are</h2>
              <p style={{ color: 'var(--text-soft)', margin: 0 }}>
                We support families across the UK, Germany, Europe, and the wider diaspora
                through flexible online learning.
              </p>
            </div>

            {/* Abstract connection graphic — local roots, global reach */}
            <svg viewBox="0 0 320 160" className="w-full h-auto" role="img" aria-label="Illustration of connection between regions">
              <g stroke="var(--accent)" strokeWidth="1.5" opacity="0.5" fill="none">
                <path d="M60,110 Q160,40 260,50" />
                <path d="M60,110 Q160,140 260,110" />
                <path d="M260,50 Q290,80 260,110" />
              </g>
              <circle cx="60" cy="110" r="7" fill="var(--accent)" />
              <circle cx="260" cy="50" r="7" fill="var(--color-heritage)" />
              <circle cx="260" cy="110" r="7" fill="var(--accent-soft)" />
              <circle cx="160" cy="80" r="4" fill="var(--text-soft)" opacity="0.4" />
            </svg>
          </div>
        </div>
      </section>

      {/* ══════════ WHAT HAPPENS NEXT ══════════ */}
      <section className="section">
        <div className="container section-title">
          <h2>What Happens After You Reach Out?</h2>
        </div>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 32,
            maxWidth: 900,
          }}
        >
          {[
            { n: '01', title: 'We Listen', desc: "Tell us about your child, what they're currently learning, and what you'd like support with." },
            { n: '02', title: 'We Recommend', desc: "We'll help you understand which learning option may be the best fit." },
            { n: '03', title: 'Your Child Gets Started', desc: 'Once you’ve chosen the right programme, we guide you through the next steps.' },
          ].map((step) => (
            <div key={step.n} style={{ textAlign: 'center' }}>
              <span
                style={{
                  display: 'inline-flex',
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                  background: 'var(--accent)',
                  color: 'var(--accent-contrast, #fff)',
                  marginBottom: 14,
                }}
              >
                {step.n}
              </span>
              <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>{step.title}</h3>
              <p style={{ color: 'var(--text-soft)', fontSize: '0.9rem' }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ REASSURANCE ══════════ */}
      <section className="section section--alt">
        <div className="container" style={{ maxWidth: 640, textAlign: 'center' }}>
          <p className="quote" style={{ display: 'inline-block', textAlign: 'left' }}>
            Every child's learning journey is different. That's why our first conversation
            is about understanding your child — not simply putting them into a programme.
          </p>
        </div>
      </section>

      {/* ══════════ FINAL CTA ══════════ */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 560 }}>
          <h2 style={{ marginBottom: 12 }}>Ready to Take the Next Step?</h2>
          <p style={{ color: 'var(--text-soft)', marginBottom: 32 }}>
            Let's talk about how Lauraedemy can support your child's learning and confidence.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button onClick={() => select('calendly')} variant="primary" size="lg">
              Book a Consultation
            </Button>
            <Button onClick={() => select('form')} variant="outline" size="lg">
              Send an Enquiry
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
