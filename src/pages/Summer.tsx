import PageHero from '../components/PageHero'
import Button from '../components/Button'

// TODO: confirm exact summer duration/dates and registration deadline with
// the client — using the standard hourly pricing and a flexible-scheduling
// note until specifics are supplied.
export default function Summer() {
  return (
    <>
      <PageHero
        eyebrow="Currently Enrolling"
        title="Summer Program"
        subtitle="Our summer program is designed for students who need extra support in Science and Mathematics, or parents who want to prepare their children ahead of the new school term."
      />

      <section className="section section--alt" data-theme="science">
        <div className="container grid grid-2">
          <div>
            <span className="eyebrow">Summer Science Program</span>
            <h2>Stay sharp over the break</h2>
            <p>
              <strong>Who it's for:</strong> Students who need extra support
              in Science or Mathematics, or who simply want a head start
              before the new school term.
            </p>
            <p>
              <strong>What students gain:</strong> Renewed confidence,
              stronger fundamentals, and a smoother start to the next school
              year.
            </p>
            <p>
              <strong>Duration/frequency:</strong> Flexible weekly sessions
              throughout the summer, scheduled around your family.
            </p>
          </div>
          <div className="card">
            <h3>Pricing</h3>
            <p className="price-tag">
              €10 <span>/ hour</span>
            </p>
            <p>How to register: send an enquiry and we'll match your child with a tutor.</p>
            <Button to="/contact" variant="primary">
              Register Now
            </Button>
          </div>
        </div>
      </section>

      <section className="section" data-theme="heritage">
        <div className="container grid grid-2">
          <div>
            <span className="eyebrow">Heritage Language Summer Program</span>
            <h2>A summer spent closer to home</h2>
            <p>
              <strong>Who it's for:</strong> Diaspora children who want fun,
              engaging exposure to their native language over the break.
            </p>
            <p>
              <strong>What students gain:</strong> Basic communication and
              vocabulary, and a stronger connection to culture and identity.
            </p>
            <p>
              <strong>Duration/frequency:</strong> 3 classes a week,
              throughout the summer.
            </p>
          </div>
          <div className="card">
            <h3>Pricing</h3>
            <p className="price-tag">
              €8 <span>/ hour</span>
            </p>
            <p>How to register: send an enquiry and we'll match your child with a tutor.</p>
            <Button to="/contact" variant="primary">
              Register Now
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
