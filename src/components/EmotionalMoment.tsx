export default function EmotionalMoment() {
  return (
    <section
      className="relative overflow-hidden text-center"
      style={{
        padding: '96px 24px',
        background:
          'linear-gradient(135deg, var(--color-brown) 0%, #2a1a0e 100%)',
      }}
    >
      {/* Subtle abstract texture — low-opacity repeating diagonal pattern, not a literal fabric image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.06,
          backgroundImage:
            'repeating-linear-gradient(45deg, var(--color-gold) 0px, var(--color-gold) 2px, transparent 2px, transparent 28px)',
        }}
      />
      <div className="relative z-10 max-w-2xl mx-auto">
        <blockquote
          className="font-heading font-bold text-white"
          style={{ fontSize: 'clamp(1.5rem, 3vw + 1rem, 2.5rem)', lineHeight: 1.3, margin: '0 0 20px' }}
        >
          Rooted in Culture. Rising in Confidence.
        </blockquote>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.05rem', lineHeight: 1.7 }}>
          Every lesson is a bridge — between where your child is now, and who they're
          becoming. Academic growth and cultural identity, built side by side.
        </p>
      </div>
    </section>
  )
}
