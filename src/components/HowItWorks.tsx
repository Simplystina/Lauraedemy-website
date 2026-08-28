const STEPS = [
  {
    title: 'Send an Enquiry',
    desc: "Reach out via WhatsApp or our consultation form. Tell us about your child's current level, subjects, or heritage language goals.",
  },
  {
    title: 'We Match a Tutor',
    desc: 'We pair your child with an experienced curriculum specialist or native-speaking tutor suited to their learning style.',
  },
  {
    title: 'Classes Begin Online',
    desc: 'Live one-on-one lessons start at convenient times, with regular updates sent directly to you.',
  },
]

export default function HowItWorks() {
  return (
    <section className="section section--alt">
      <div className="container section-title">
        <span className="eyebrow">Simple Steps</span>
        <h2>How It Works</h2>
      </div>

      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 32,
          maxWidth: 980,
        }}
      >
        {STEPS.map((step, i) => (
          <div key={step.title} style={{ textAlign: 'center', position: 'relative' }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: 'var(--accent)',
                color: 'var(--accent-contrast, #fff)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontFamily: 'var(--font-heading)',
                margin: '0 auto 16px',
              }}
            >
              {i + 1}
            </div>
            <h3 style={{ marginBottom: 8, fontSize: '1.05rem' }}>{step.title}</h3>
            <p style={{ color: 'var(--text-soft)', fontSize: '0.9rem' }}>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
