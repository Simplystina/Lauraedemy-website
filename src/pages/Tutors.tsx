import PageHero from '../components/PageHero'

export default function Tutors() {
  return (
    <>
      <PageHero eyebrow="Our Team" title="Our Tutors" />

      <section className="section">
        <div className="container card" style={{ maxWidth: 720, margin: '0 auto' }}>
          <p>
            Our tutors are carefully selected based on subject knowledge,
            communication skills, reliability, and ability to support
            students with patience and clarity.
          </p>
          <p className="note">Tutor profiles coming soon.</p>
        </div>
      </section>
    </>
  )
}
