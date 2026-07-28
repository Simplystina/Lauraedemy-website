import PageHero from '../components/PageHero'
import WhatsAppButton from '../components/WhatsAppButton'

const TOPICS = [
  "Your child's current academic challenges",
  'Learning gaps in Science, Mathematics, or a specific exam board',
  'Confidence — a child who has fallen behind or lost motivation',
  'Heritage language goals for a child growing up abroad',
  'General guidance on where to start, even if you’re not ready to enrol yet',
]

export default function Consultation() {
  return (
    <>
      <PageHero
        eyebrow="Parent Consultation"
        title="Talk to Us Before You Decide Anything"
        subtitle="A one-on-one conversation about your child's specific needs — no obligation, no pressure to enrol."
      />

      <section className="section">
        <div className="container grid grid-2">
          <div className="card">
            <h3>What We'll Talk About</h3>
            <ul className="check-list">
              {TOPICS.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3>How It Works</h3>
            <p>
              Message us on WhatsApp to request a consultation. Tell us a
              little about your child and what's on your mind, and we'll
              arrange a time to talk it through — by phone, video call, or
              WhatsApp, whichever is easiest for you.
            </p>
            <p className="note">
              This is a conversation, not a sales pitch — plenty of parents
              use it just to figure out what kind of support their child
              actually needs.
            </p>
          </div>
        </div>

        <div className="container btn-row btn-row--center" style={{ marginTop: 32 }}>
          <WhatsAppButton>Book a Consultation</WhatsAppButton>
        </div>
      </section>
    </>
  )
}
