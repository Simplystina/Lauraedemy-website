import { Link } from 'react-router-dom'
import Button from '../components/Button'
import WhatsAppButton from '../components/WhatsAppButton'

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
        <div className="container grid grid-2">
          <div className="card" data-theme="science">
            <h3>Science &amp; Mathematics Tutoring</h3>
            <p>
              One-on-one online lessons, exam preparation and summer support
              for students who want to build confidence in Science and
              Mathematics.
            </p>
            <p className="price-tag">
              €10 <span>/ hour</span>
            </p>
            <Link to="/programs" className="btn btn-outline">
              Learn More
            </Link>
          </div>
          <div className="card" data-theme="heritage">
            <h3>Heritage Language School</h3>
            <p>
              Fun, engaging native language lessons — Igbo, Yoruba, Efik,
              Urhobo or any Nigerian language on request — 3 times a week.
            </p>
            <p className="price-tag">
              €8 <span>/ hour</span>
            </p>
            <Link to="/programs" className="btn btn-outline">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section className="section" data-theme="science">
        <div className="container section-title">
          <span className="eyebrow">Currently Enrolling</span>
          <h2>Keep Learning Through the Summer</h2>
          <p>
            Extra Science &amp; Mathematics support, or fun heritage language
            lessons — a great way to stay sharp, or stay connected, before the
            new school term.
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
            Structured, one-on-one online learning designed for children
            growing up between two worlds.
          </p>
        </div>
        <div className="container">
          <ul className="check-list grid grid-3">
            <li>Private one-on-one lessons</li>
            <li>Flexible online learning</li>
            <li>Structured tutoring &amp; parent-friendly communication</li>
            <li>Support for struggling students</li>
            <li>Heritage &amp; identity learning</li>
            <li>Diaspora-focused approach</li>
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
          <h2>Not Sure Where to Start?</h2>
        </div>
        <div className="container" style={{ maxWidth: 640, textAlign: 'center' }}>
          <ul className="check-list" style={{ textAlign: 'left', marginBottom: 32 }}>
            <li>Is your child struggling with Science or Mathematics?</li>
            <li>
              Are you raising your child abroad and want them to learn their
              native language?
            </li>
          </ul>
          <div className="btn-row btn-row--center">
            <WhatsAppButton>Speak With Us</WhatsAppButton>
            <Link to="/for-parents" className="btn btn-outline">
              See All Questions
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
