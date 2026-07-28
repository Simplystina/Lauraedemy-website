import PageHero from '../components/PageHero'

interface Reason {
  title: string
  detail: string
}

const REASONS: Reason[] = [
  {
    title: 'Private, One-on-One Lessons',
    detail:
      "Your child gets a tutor's full attention every session — not a shared seat in a group class.",
  },
  {
    title: 'Flexible Online Scheduling',
    detail:
      'Lessons fit around school, activities, and time zones — you choose the day and time.',
  },
  {
    title: 'Real Progress Updates',
    detail:
      "Parents get clear, honest feedback on what's working and what still needs attention.",
  },
  {
    title: 'Support for Struggling Students',
    detail:
      'Extra help for children who are falling behind, not just those already doing fine.',
  },
  {
    title: 'Science & Maths Specialists',
    detail:
      'Tutors focused specifically on these subjects, across GCSE, IGCSE, A-Level and the German curriculum.',
  },
  {
    title: 'Heritage Language & Identity',
    detail:
      'Structured lessons in Igbo, Yoruba, Efik, Urhobo, or another language on request — built for real conversational ability.',
  },
  {
    title: 'Built for Families Abroad',
    detail:
      'We understand the specific challenge of raising academically strong, culturally connected kids outside Nigeria.',
  },
]

export default function WhyUs() {
  return (
    <>
      <PageHero
        eyebrow="Why Choose Lauraedemy"
        title="What You Actually Get, Not Just Promises"
      />

      <section className="section">
        <div className="container">
          <ul className="check-list grid grid-2">
            {REASONS.map((reason) => (
              <li key={reason.title}>
                <span>
                  <strong>{reason.title}</strong>
                  <br />
                  {reason.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
