import PageHero from '../components/PageHero'

export default function Testimonials() {
  return (
    <>
      <PageHero eyebrow="Testimonials" title="What Families Say" />

      <section className="section">
        <div className="container card" style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
          <p>
            Testimonials coming soon as our students and families continue
            their learning journey with us.
          </p>
        </div>
      </section>
    </>
  )
}
