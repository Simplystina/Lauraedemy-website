import { Link } from 'react-router-dom'
import Button from '../components/Button'
import WhatsAppButton from '../components/WhatsAppButton'
import PriceTag from '../components/PriceTag'
import { PRICING } from '../data/site'

export default function Home() {
  return (
    <>
      <section className="hero container">
        <span className="eyebrow">Lauraedemy Educational Consult</span>
        <h1>Online Science Tutoring and Heritage Language Learning for Children</h1>
        <p className="lede">
          Lauraedemy Educational Consult provides structured one-on-one online
          tutoring in Science and Mathematics, as well as heritage language
          classes for children in the diaspora.
        </p>
        <div className="btn-row btn-row--center">
          <Button to="/contact" variant="primary">
            Enquire Now
          </Button>
          <Button to="/programs" variant="outline">
            View Our Programs
          </Button>
          <WhatsAppButton />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container section-title">
          <h2>Ongoing, Year-Round Lessons</h2>
          <p>
            Weekly one-on-one sessions that run right through the school
            year — this is our core offering, available every month, not
            just a summer extra.
          </p>
        </div>
        <div className="container grid grid-2">
          <div className="card" data-theme="science">
            <h3>Science &amp; Mathematics Tutoring</h3>
            <p>
              One-on-one online lessons covering GCSE, IGCSE, A-Level/AS-Level
              (AQA, OCR, Edexcel) and the German school system, plus exam
              preparation and help for students who are falling behind.
            </p>
            <PriceTag price={PRICING.science} />
            <Link to="/programs" className="btn btn-outline">
              Learn More
            </Link>
          </div>
          <div className="card" data-theme="heritage">
            <h3>Heritage Language School</h3>
            <p>
              Weekly native language lessons — Igbo, Yoruba, Efik, Urhobo or
              any Nigerian language on request — so your child can actually
              speak and understand, not just recognise a few words.
            </p>
            <PriceTag price={PRICING.heritage} />
            <Link to="/programs" className="btn btn-outline">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section className="section" data-theme="science">
        <div className="container section-title">
          <span className="eyebrow">Also Available</span>
          <h2>Summer Intensive Programs</h2>
          <p>
            On top of our year-round lessons, we run a dedicated Summer
            Programme each break — extra Science &amp; Mathematics support, or
            fun heritage language lessons, to keep your child sharp or
            connected before the new term.
          </p>
        </div>
        <div className="container btn-row btn-row--center">
          <Button to="/summer" variant="primary">
            Explore the Summer Program
          </Button>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container section-title">
          <h2>Why Families Choose Lauraedemy</h2>
          <p>
            Weekly lessons built around your child's actual needs — not a
            one-size-fits-all class.
          </p>
        </div>
        <div className="container">
          <ul className="check-list grid grid-3">
            <li>Private one-on-one lessons</li>
            <li>Flexible online scheduling</li>
            <li>Regular, honest progress updates for parents</li>
            <li>Support for students who are falling behind</li>
            <li>Heritage &amp; identity learning</li>
            <li>Built for families raising kids outside Nigeria</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container section-title">
          <h2>How It Works</h2>
          <p>Getting started is simple — here's what happens after you reach out.</p>
        </div>
        <div className="container" style={{ maxWidth: 640 }}>
          <ol className="step-list">
            <li>Send an enquiry</li>
            <li>Tell us your child's learning need</li>
            <li>We match your child with a tutor</li>
            <li>Classes begin online</li>
          </ol>
        </div>
        <div className="container btn-row btn-row--center" style={{ marginTop: 32 }}>
          <Link to="/how-it-works" className="btn btn-outline">
            See the Full Process
          </Link>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container section-title">
          <h2>Not Sure Where to Start? Book a Free Consultation</h2>
          <p>
            Talk to us directly about your child's current academic
            challenges, learning gaps, or confidence — no obligation, just a
            conversation about what would actually help.
          </p>
        </div>
        <div className="container btn-row btn-row--center">
          <WhatsAppButton>Book a Consultation</WhatsAppButton>
          <Link to="/consultation" className="btn btn-outline">
            Learn More
          </Link>
        </div>
      </section>
    </>
  )
}
