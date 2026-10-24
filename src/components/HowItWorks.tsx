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
    <section className="section">
      <div className="container section-title">
        <span className="eyebrow">Simple Steps</span>
        <h2 className="">How It Works</h2>
      </div>

      <div className="container">
        <div className="hiw-steps">
          {STEPS.map((step, i) => (
            <div key={step.title} className="hiw-step">
              <div className="hiw-step__badge">{i + 1}</div>
              <h3 className="hiw-step__title">{step.title}</h3>
              <p className="hiw-step__desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
