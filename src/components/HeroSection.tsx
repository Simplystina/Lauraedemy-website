import Button from './Button'
import heroImg from '../assets/programs-hero.png'

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden hero-fullscreen text-center bg-stone-900"
      style={{ backgroundImage: `url(${heroImg})`, backgroundSize: 'cover', backgroundPosition: 'center 25%' }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(26,16,38,0.86) 0%, rgba(59,36,21,0.8) 45%, rgba(27,51,38,0.84) 100%)',
        }}
      />
      <div className="relative z-10 max-w-3xl mx-auto px-6 animate-fade-in-up">
        <span className="inline-block text-eyebrow uppercase text-gold-soft mb-4">
          Our Programs
        </span>
        <h1 className="font-heading text-h1 text-white mb-5" style={{ textShadow: '0 4px 16px rgba(0,0,0,0.35)' }}>
          Rooted in Culture. Rising in Confidence.
        </h1>
        <p className="text-white/90 text-body-lg mb-9 max-w-2xl mx-auto">
          Personalised online learning in Science, Mathematics, and Heritage Languages —
          designed around your child, not a one-size-fits-all curriculum.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href="#programs-showcase" variant="primary" size="lg">
            Explore Our Programs
          </Button>
          <Button to="/consultation" variant="ghost-light" size="lg">
            Find the Right Program
          </Button>
        </div>
      </div>
    </section>
  )
}
