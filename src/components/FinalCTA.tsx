import Button from './Button'
import { TRIAL_CLASS_LINK } from '../data/site'

export default function FinalCTA() {
  return (
    <section
      className="text-center"
      style={{ padding: '80px 24px', background: 'var(--color-brown)' }}
    >
      <div className="max-w-2xl mx-auto">
        <h2 className="font-heading font-bold text-white" style={{ fontSize: 'clamp(1.6rem, 2.5vw + 1rem, 2.4rem)', marginBottom: 16 }}>
          Choose the Support That Fits Your Child Best
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', marginBottom: 32 }}>
          Book a trial class or send an enquiry to find the right programme for your family.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href={TRIAL_CLASS_LINK} variant="primary" size="lg">
            Book a Trial Class
          </Button>
          <Button to="/contact" variant="ghost-light" size="lg">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  )
}
