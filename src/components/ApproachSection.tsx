import { GiTargetArrows, GiHeartKey, GiTreeBranch } from 'react-icons/gi'

const PRINCIPLES = [
  {
    icon: GiTargetArrows,
    title: 'Personalised',
    desc: "Lessons are shaped around each learner's pace, strengths, and areas for growth.",
  },
  {
    icon: GiHeartKey,
    title: 'Child-Centred',
    desc: 'Children are encouraged to participate, ask questions, and build real confidence.',
  },
  {
    icon: GiTreeBranch,
    title: 'Rooted in Identity',
    desc: 'Heritage language lessons keep children connected to language, culture, and family.',
  },
]

export default function ApproachSection() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 720, textAlign: 'center' }}>
        <span className="eyebrow">Learning, the Lauraedemy Way</span>
        <h2>Every child learns differently. Their learning should reflect that.</h2>
        <p className="text-body" style={{ color: 'var(--text-soft)' }}>
          Our programmes combine structure, personal attention, and encouragement to create
          learning experiences where children can understand, participate, ask questions, and
          grow in confidence.
        </p>
      </div>

      <div className="container grid grid-3" style={{ marginTop: 48 }}>
        {PRINCIPLES.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="group"
            style={{ textAlign: 'center', padding: '0 8px' }}
          >
            <Icon
              className="transition-transform duration-300 group-hover:-translate-y-1"
              style={{ fontSize: '2.25rem', color: 'var(--accent)', margin: '0 auto 14px' }}
            />
            <h3 style={{ marginBottom: 8 }}>{title}</h3>
            <p className="text-small" style={{ color: 'var(--text-soft)' }}>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
