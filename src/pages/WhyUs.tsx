import PageHero from '../components/PageHero'

const REASONS = [
  'Private one-on-one lessons',
  'Flexible online learning',
  'Parent-friendly communication',
  'Structured tutoring',
  'Support for struggling students',
  'Science and Maths focus',
  'Heritage and identity learning',
  'Diaspora-focused approach',
]

export default function WhyUs() {
  return (
    <>
      <PageHero
        eyebrow="Why Choose Lauraedemy"
        title="Built on Trust, Structure, and Care"
      />

      <section className="section">
        <div className="container">
          <ul className="check-list grid grid-2">
            {REASONS.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
