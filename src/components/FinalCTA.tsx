import Button from './Button'
import { TRIAL_CLASS_LINK } from '../data/site'

export default function FinalCTA() {
  return (
    <section
      className="section section--alt"
      style={{ textAlign: 'center', borderTop: '1px solid rgba(217, 164, 65, 0.35)' }}
    >
      <div className="container" style={{ maxWidth: 560 }}>
        <h2 style={{ marginBottom: 16 }}>Choose the Support That Fits Your Child Best</h2>
        <p style={{ color: 'var(--text-soft)', fontSize: '1.05rem', marginBottom: 32 }}>
          Book a trial class or send an enquiry to find the right programme for your family.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href={TRIAL_CLASS_LINK} variant="primary" size="lg">
            Book a Trial Class
          </Button>
          <Button to="/contact" variant="outline" size="lg">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  )
}
