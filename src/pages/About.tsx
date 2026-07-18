import PageHero from '../components/PageHero'
import WhatsAppButton from '../components/WhatsAppButton'

// TODO: swap in the real founding story (launch date, founder's personal
// "why") once supplied — the copy below is written generically so it stays
// truthful until those specifics are provided.
export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Lauraedemy"
        title="The Heart Behind Lauraedemy"
        subtitle="Helping children excel academically while staying rooted in who they are."
      />

      <section className="section">
        <div className="container grid grid-2">
          <div className="card">
            <h3>Why We Started</h3>
            <p>
              Lauraedemy Educational Consult was created for children growing
              up far from home — kids who need strong academic support in
              Science and Mathematics, and who also deserve the chance to
              speak, understand, and feel proud of their native language and
              culture.
            </p>
            <p>
              Many diaspora families face the same challenge: school covers
              the academics, but there's rarely time or resources left to pass
              on the language and heritage that connect children back to
              family, culture, and identity. Lauraedemy exists to close that
              gap.
            </p>
          </div>
          <div className="card">
            <h3>Who We Focus On</h3>
            <p>
              We work with children in Germany, the UK, across Europe, and
              the wider diaspora — wherever a child is growing up away from
              home but a parent wants them rooted in both academic excellence
              and cultural identity.
            </p>
            <p>
              Every lesson is structured, one-on-one, and built around the
              individual child — because confidence grows fastest in a space
              designed just for them.
            </p>
          </div>
        </div>

        <div className="container">
          <blockquote className="quote">
            At Lauraedemy, we believe children should not only excel
            academically but also stay connected to their roots, language,
            and identity.
          </blockquote>
        </div>

        <div className="container btn-row btn-row--center">
          <WhatsAppButton>Talk to Us About Your Child</WhatsAppButton>
        </div>
      </section>
    </>
  )
}
