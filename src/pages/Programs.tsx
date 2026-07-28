import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import PriceTag from '../components/PriceTag'
import { PRICING } from '../data/site'

const UK_EXAMS = ['AQA', 'OCR', 'Edexcel', 'IGCSE', 'GCSE', 'A-Level', 'AS-Level']

export default function Programs() {
  return (
    <>
      <PageHero
        eyebrow="In-School / Year-Round Programs"
        title="Two Ways We Support Your Child"
        subtitle="Structured academic tutoring, and a heritage language school designed for children in the diaspora — available all year, with an extra Summer Programme during the school break."
      />

      <section className="section section--alt" data-theme="science">
        <div className="container grid grid-2">
          <div>
            <span className="eyebrow">Science &amp; Mathematics Tutoring</span>
            <h2>Build confidence, one lesson at a time</h2>
            <ul className="check-list">
              <li>One-on-one online lessons, running throughout the school year</li>
              <li>Science subjects and Mathematics</li>
              <li>Support for students who are falling behind</li>
              <li>Exam preparation</li>
              <li>Summer learning support</li>
              <li>Preparation ahead of the new school term</li>
            </ul>
          </div>
          <div className="card">
            <h3>Pricing</h3>
            <PriceTag price={PRICING.science} />
            <p>One-on-one online sessions, scheduled around your family.</p>
            <Button to="/contact" variant="primary">
              Enquire Now
            </Button>
          </div>
        </div>

        <div className="container">
          <div className="card">
            <h3>Exams &amp; Curricula We Support</h3>
            <p>
              <strong>UK:</strong> {UK_EXAMS.join(', ')}.
            </p>
            <p>
              <strong>Germany:</strong> the German school system, from
              Grundschule through Gymnasium and Abitur preparation.
            </p>
            <p className="note">
              Studying under a different exam board or curriculum? Send us an
              enquiry — we'll let you know if we can help.
            </p>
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
            <PriceTag price={PRICING.heritage} />
            <p>Classes run 3 times a week.</p>
            <Button to="/contact" variant="primary">
              Enquire Now
            </Button>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container" style={{ textAlign: 'center' }}>
          <p>
            Looking for extra support just for the school break?{' '}
            <Link to="/summer" className="btn btn-outline" style={{ marginLeft: 8 }}>
              See Our Summer Programme
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
