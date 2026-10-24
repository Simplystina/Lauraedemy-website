import ProgramCard from './ProgramCard'
import scienceMathImg from '../assets/science-math-card.png'
import heritageImg from '../assets/heritage-card.jpg'

export default function ProgramShowcase() {
  return (
    <section id="programs-showcase" className="section section--spacious section--alt">
      <div className="container section-title">
        <span className="eyebrow">What We Offer</span>
        <h2>Two Ways We Help Your Child Thrive</h2>
        <p>
          Structured academic tutoring, and a heritage language school designed for
          children in the diaspora — built around your child, not a generic curriculum.
        </p>
      </div>

      <div className="container grid grid-2" style={{ maxWidth: 980 }}>
        <ProgramCard
          theme="science"
          eyebrow="Science & Mathematics"
          title="Science & Mathematics Tutoring"
          description="One-on-one lessons across Mathematics, Biology, Physics, Chemistry, and Computer Science — covering GCSE, IGCSE, A-Level/AS-Level, and the German school system."
          image={scienceMathImg}
          ctaText="Explore Science & Maths"
          ctaLink="/programs"
        />
        <ProgramCard
          theme="heritage"
          eyebrow="Heritage Language School"
          title="Heritage Language School"
          description="Weekly lessons in Igbo, Yoruba, Efik, Urhobo, or any Nigerian language on request, so your child can actually speak and understand — not just recognise a few words."
          tagline="Rooted in culture. Rising in confidence."
          image={heritageImg}
          ctaText="Explore Heritage Language"
          ctaLink="/programs"
        />
      </div>
    </section>
  )
}
