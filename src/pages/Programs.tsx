import PageHero from '../components/PageHero'
import Button from '../components/Button'

export default function Programs() {
  return (
    <>
      <PageHero
        eyebrow="Our Programs"
        title="Two Ways We Support Your Child"
        subtitle="Structured academic tutoring, and a heritage language school designed for children in the diaspora."
      />

      <section className="section section--alt" data-theme="science">
        <div className="container grid grid-2">
          <div>
            <span className="eyebrow">Science &amp; Mathematics Tutoring</span>
            <h2>Build confidence, one lesson at a time</h2>
            <ul className="check-list">
              <li>One-on-one online lessons</li>
              <li>Science subjects and Mathematics</li>
              <li>Support for students struggling academically</li>
              <li>Exam preparation</li>
              <li>Summer learning support</li>
              <li>Preparation ahead of the new school term</li>
            </ul>
          </div>
          <div className="card">
            <h3>Pricing</h3>
            <p className="price-tag">
              €10 <span>/ hour</span>
            </p>
            <p>One-on-one online sessions, scheduled around your family.</p>
            <Button to="/contact" variant="primary">
              Enquire Now
            </Button>
          </div>
        </div>
      </section>

      <section className="section" data-theme="heritage">
        <div className="container grid grid-2">
          <div>
            <span className="eyebrow">Heritage Language School</span>
            <h2>Stay connected to language and culture</h2>
            <ul className="check-list">
              <li>
                Native language learning (Igbo, Yoruba, Efik, Urhobo, or any
                Nigerian language on request)
              </li>
              <li>Cultural connection</li>
              <li>Basic communication and vocabulary</li>
              <li>Fun and engaging lessons for children</li>
              <li>Designed for children in the diaspora</li>
            </ul>
          </div>
          <div className="card">
            <h3>Pricing</h3>
            <p className="price-tag">
              €8 <span>/ hour</span>
            </p>
            <p>Classes run 3 times a week.</p>
            <Button to="/contact" variant="primary">
              Enquire Now
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
