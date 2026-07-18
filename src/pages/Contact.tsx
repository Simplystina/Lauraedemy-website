import { useState, type ChangeEvent, type FormEvent } from 'react'
import PageHero from '../components/PageHero'
import WhatsAppButton from '../components/WhatsAppButton'
import { CONTACT_EMAIL, LINKTREE_LINK } from '../data/site'

const PROGRAM_OPTIONS = ['Science', 'Mathematics', 'Heritage Language']

type SummerProgramChoice = 'Yes' | 'No'
type FormStatus = 'idle' | 'sending' | 'success' | 'error'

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
      <PageHero
        eyebrow="Contact Us"
        title="Let's Find the Right Support for Your Child"
        subtitle="Fill out the form below, or reach us directly on WhatsApp or email."
      />

      <section className="section">
        <div className="container grid grid-2">
          <form className="card form-grid" onSubmit={handleSubmit}>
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

          <div className="card" style={{ height: 'fit-content' }}>
            <h3>Other Ways to Reach Us</h3>
            <p>
              <strong>Email:</strong>{' '}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
            <div className="btn-row" style={{ marginBottom: 20 }}>
              <WhatsAppButton />
            </div>
            <p>
              <a href={LINKTREE_LINK} target="_blank" rel="noopener noreferrer">
                See all our social links
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
