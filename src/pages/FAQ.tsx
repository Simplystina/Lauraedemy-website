import { useState } from 'react'
import PageHero from '../components/PageHero'

interface FaqEntry {
  q: string
  a: string
}

const FAQS: FaqEntry[] = [
  {
    q: 'What subjects do you teach?',
    a: 'Science and Mathematics, plus heritage language classes (Igbo, Yoruba, Efik, Urhobo, or any Nigerian language on request).',
  },
  {
    q: 'Are the classes online?',
    a: 'Yes — all lessons take place online, so your child can join from anywhere in the world.',
  },
  {
    q: 'Are the lessons one-on-one?',
    a: 'Yes, every lesson is private, one-on-one tutoring built around your child.',
  },
  {
    q: 'How much do classes cost?',
    a: 'Science and Mathematics tutoring is €10 per hour. Heritage language classes are €8 per hour, held 3 times a week.',
  },
  {
    q: 'How often are the language classes?',
    a: 'Heritage language classes run 3 times a week.',
  },
  {
    q: 'Who are the classes for?',
    a: 'Children in the diaspora who want strong academic support and a deeper connection to their heritage language and culture.',
  },
  {
    q: 'Do you teach students in Germany and the UK?',
    a: 'Yes — we teach children across Germany, the UK, Europe, and the wider diaspora.',
  },
  {
    q: 'How do I register my child?',
    a: 'Send an enquiry through our contact form or WhatsApp, tell us your child’s learning need, and we’ll match them with the right tutor.',
  },
  {
    q: 'Can I speak with someone before enrolling?',
    a: 'Of course — reach out on WhatsApp or by email and we’ll happily answer any questions first.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently Asked Questions" />

      <section className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div className="faq-item" key={item.q}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                >
                  {item.q}
                  <span className="faq-icon">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <p className="faq-answer">{item.a}</p>}
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
