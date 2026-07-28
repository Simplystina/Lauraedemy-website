import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import WhatsAppButton from '../components/WhatsAppButton'

const QUESTIONS = [
  'Is your child struggling with Science or Mathematics?',
  'Do you want your child to stay academically active this summer?',
  'Are you raising your child abroad and want them to learn their native language?',
  'Do you want structured online lessons with clear support?',
]

export default function ForParents() {
  return (
    <>
      <PageHero eyebrow="For Parents" title="A Few Questions for You" />

      <section className="section">
        <div className="container" style={{ maxWidth: 640, textAlign: 'center' }}>
          <ul className="check-list" style={{ textAlign: 'left', marginBottom: 40 }}>
            {QUESTIONS.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
          <div className="btn-row btn-row--center">
            <WhatsAppButton>Speak With Us</WhatsAppButton>
            <Link to="/consultation" className="btn btn-outline">
              Book a Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
