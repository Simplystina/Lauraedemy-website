import PageHero from '../components/PageHero'
import Button from '../components/Button'

const STEPS = [
  'Send an enquiry',
  "Tell us your child's learning need",
  'We recommend the right support',
  'We match your child with a tutor',
  'Classes begin online',
  'Parents receive updates',
]

export default function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How It Works"
        title="Getting Started Is Simple"
        subtitle="We know clarity matters to parents — here's exactly what happens after you reach out."
      />

       <section className="section">
        <div className="container" style={{ maxWidth: 640 }}>
          <ol className="step-list">
            {STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div className="container btn-row btn-row--center" style={{ marginTop: 40 }}>
          <Button to="/contact" variant="primary">
            Send an Enquiry
          </Button>
        </div>
      </section>
    </>
  )
}
