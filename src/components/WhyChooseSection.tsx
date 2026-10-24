import { GiPerson, GiChatBubble, GiOpenBook, GiEarthAfricaEurope } from 'react-icons/gi'

const POINTS = [
  {
    icon: GiPerson,
    title: 'Personalised, One-on-One',
    desc: 'Every lesson is private and built around your child — not a shared classroom seat.',
  },
  {
    icon: GiChatBubble,
    title: 'Clear, Honest Communication',
    desc: 'Parents get real progress updates, not vague reassurance.',
  },
  {
    icon: GiOpenBook,
    title: 'Structured, Not Improvised',
    desc: 'Lessons follow a clear plan that adapts as your child grows.',
  },
  {
    icon: GiEarthAfricaEurope,
    title: 'Academics & Identity, Together',
    desc: 'A rare blend of academic growth and cultural connection, in one place.',
  },
]

export default function WhyChooseSection() {
  return (
    <section className="section section--spacious">
      <div className="container section-title">
        <h2>Why Families Choose Lauraedemy</h2>
      </div>

      <div
        className="container grid grid-cols-1 lg:grid-cols-2"
        style={{ maxWidth: 960 }}
      >
        {POINTS.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="transition-colors duration-300"
            style={{
              display: "flex",
              gap: 16,
              padding: 24,
              borderRadius: 16,
              background: "var(--bg-alt)",
              border: "1px solid rgba(59, 36, 21, 0.08)",
            }}
          >
            <Icon
              style={{
                fontSize: "1.75rem",
                color: "var(--accent)",
                flexShrink: 0,
              }}
            />
            <div>
              <p
                className="text-body whitespace-nowrap"
                style={{ marginBottom: 6 }}
              >
                {title}
              </p>
              <p
                className="text-body"
                style={{ color: "var(--text-soft)", margin: 0 }}
              >
                {desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
