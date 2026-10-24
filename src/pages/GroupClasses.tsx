import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { FaWhatsapp } from 'react-icons/fa'
import Button from '../components/Button'
import { WHATSAPP_LINK } from '../data/site'
// Placeholder photos reused from elsewhere on the site — swap these imports when
// dedicated Group Classes photos are ready.
import heroImg from '../assets/summer-students-library.png'
import journeyImg from '../assets/program-hero.png'
import groupStudyImg from '../assets/summer-program2.png'
import heritageImg from '../assets/heritage-card.jpg'
import {
  COHORT_SIZE,
  PROGRAMME_DATES,
  GROUP_PRICING,
  PATHWAYS,
  SCIENCE_JOURNEY,
  CURRICULUM,
  LEVEL_LABELS,
  LEVEL_NOTES,
  SUBJECT_LABELS,
  EXAM_BOARDS,
  PARENTS_RECEIVE,
  WEEKLY_RHYTHM,
  LANGUAGE_PLAN,
  LANGUAGES,
  LANGUAGE_GROUPING,
  CHECKLISTS,
  type Level,
  type Subject,
} from '../data/groupProgramme'

const LEVELS = Object.keys(LEVEL_LABELS) as Level[]
const SUBJECTS = Object.keys(SUBJECT_LABELS) as Subject[]

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`px-4 py-2 rounded-full text-button border transition-all duration-200 ${
        active
          ? 'bg-(--accent) border-(--accent) text-white shadow-md'
          : 'bg-white border-[rgba(59,36,21,0.15)] text-(--text) hover:border-(--accent)'
      }`}
    >
      {children}
    </button>
  )
}

export default function GroupClasses() {
  const [level, setLevel] = useState<Level>('igcse')
  const [subject, setSubject] = useState<Subject>('maths')
  const plan = CURRICULUM[level][subject]

  return (
    <>
      {/* ══════════ HERO ══════════ */}
      <section
        className="relative overflow-hidden text-center"
        style={{
          backgroundImage: `url(${heroImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          paddingTop: 'var(--space-section-spacious)',
          paddingBottom: 'var(--space-section-spacious)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(26,16,38,0.88) 0%, rgba(59,36,21,0.84) 45%, rgba(27,51,38,0.86) 100%)',
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6 animate-fade-in-up">
          <span className="text-eyebrow uppercase text-gold mb-3 inline-block">
            UK Small-Group Programme
          </span>
          <h1
            className="font-heading text-white text-h1 mb-5"
            style={{ textShadow: '0 4px 16px rgba(0,0,0,0.35)' }}
          >
            Small-Group IGCSE &amp; A-Level Science, Maths and Heritage Languages
          </h1>
          <p className="text-white/90 text-body-lg mb-8 max-w-2xl mx-auto">
            Groups of 3–5 students, focused teaching and clear progress. Live online classes for
            UK learners, matched to your child's level and exam board.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 mb-9">
            {[COHORT_SIZE + ' per group', 'AQA · OCR · Pearson Edexcel', 'Starts 23 November 2026'].map(
              (chip) => (
                <span
                  key={chip}
                  className="px-3.5 py-1.5 rounded-full text-small text-white bg-white/10 border border-white/25 backdrop-blur-xs"
                >
                  {chip}
                </span>
              ),
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg">
              Check Availability
            </Button>
            <Button href="#pricing" variant="ghost-light" size="lg">
              See Pricing
            </Button>
          </div>
        </div>
      </section>

      {/* ══════════ CHOOSE YOUR PATHWAY ══════════ */}
      <section className="section bg-(--bg)">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-eyebrow uppercase text-gold mb-3 block">Choose your pathway</span>
            <h2 className="text-h2 font-heading text-(--text) mb-4">One programme, four routes</h2>
            <p className="text-body-lg text-(--text-soft)">
              Every group is built around the same subject, level and, wherever possible, the same
              exam board, so lessons stay focused on what your child actually needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PATHWAYS.map((p) => (
              <div
                key={p.id}
                data-theme={p.theme}
                className="group relative flex flex-col p-6 rounded-3xl border shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl overflow-hidden pathway-card--blend"
              >
                <div className="pathway-card__wash pathway-card__wash--top" aria-hidden="true" />
                <div className="pathway-card__wash pathway-card__wash--bottom" aria-hidden="true" />
                <div className="pathway-card__grid" aria-hidden="true" />
                <span className="text-eyebrow uppercase text-(--accent) mb-2">{p.duration}</span>
                <h3 className="text-h3 font-heading text-(--text) mb-3">{p.title}</h3>
                <p className="text-small text-(--text-soft) mb-4">{p.who}</p>
                <p className="text-small text-(--text) font-medium mt-auto pt-4 border-t border-stone-100">
                  {p.promise}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ PROGRAMME JOURNEY ══════════ */}
      <section className="section section--spacious bg-(--bg-alt)" data-theme="science">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-eyebrow uppercase text-(--accent) mb-3 block">
              Science &amp; Mathematics · {PROGRAMME_DATES.science}
            </span>
            <h2 className="text-h2 font-heading text-(--text) mb-4">A structured 12-week journey</h2>
            <p className="text-body-lg text-(--text-soft)">
              Not a set of disconnected tutoring sessions. Each month has a clear job, building
              towards confident exam performance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10">
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white/80 aspect-4/3 lg:aspect-square max-w-md mx-auto lg:max-w-none">
                <img
                  src={journeyImg}
                  alt="Student learning in a live online lesson"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-linear-to-t from-brown/35 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            <ol className="lg:col-span-7 space-y-4">
              {SCIENCE_JOURNEY.map((stage, i) => (
                <li
                  key={stage.title}
                  className="flex gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-[rgba(59,36,21,0.12)] shadow-md"
                >
                  <span className="w-8 h-8 rounded-lg bg-(--accent) text-white text-small flex items-center justify-center font-bold shrink-0">
                    {i + 1}
                  </span>
                  <div>
                    <span className="text-eyebrow uppercase text-(--accent) block mb-0.5">{stage.label}</span>
                    <h3 className="text-h4 font-heading text-(--text) mb-1">{stage.title}</h3>
                    <p className="text-small text-(--text-soft)">{stage.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="max-w-3xl mx-auto p-5 rounded-2xl bg-white/70 border border-[rgba(59,36,21,0.1)] text-center">
            <p className="text-small text-(--text-soft)">
              <strong className="text-(--text)">Honest positioning:</strong> this is focused
              3-month support, not a promise to teach a whole A-Level specification from zero in
              12 weeks. The tutor prioritises the topics that will make the biggest difference for
              each group.
            </p>
          </div>
        </div>
      </section>

      {/* ══════════ CURRICULUM EXPLORER ══════════ */}
      <section className="section section--spacious bg-(--bg)" data-theme="science">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-eyebrow uppercase text-(--accent) mb-3 block">
              What your child will cover
            </span>
            <h2 className="text-h2 font-heading text-(--text) mb-4">
              Explore the month-by-month plan
            </h2>
            <p className="text-body-lg text-(--text-soft)">
              Pick a level and subject. Topics are illustrative: the Week 1 diagnostic and your
              child's exam board decide the final priorities.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 mb-8">
            <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Level">
              {LEVELS.map((l) => (
                <TabButton key={l} active={level === l} onClick={() => setLevel(l)}>
                  {LEVEL_LABELS[l]}
                </TabButton>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Subject">
              {SUBJECTS.map((s) => (
                <TabButton key={s} active={subject === s} onClick={() => setSubject(s)}>
                  {SUBJECT_LABELS[s]}
                </TabButton>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-[rgba(59,36,21,0.12)] shadow-xl overflow-hidden">
            <div className="px-6 sm:px-8 py-5 bg-(--bg-alt) border-b border-[rgba(59,36,21,0.08)]">
              <h3 className="text-h3 font-heading text-(--text)">
                {LEVEL_LABELS[level]} {SUBJECT_LABELS[subject]}
              </h3>
            </div>
            <ol className="divide-y divide-stone-100">
              {plan.map((month, i) => (
                <li key={month.focus} className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-6 sm:px-8 py-6">
                  <div className="md:col-span-3">
                    <span className="text-eyebrow uppercase text-(--accent) block mb-1">
                      Month {i + 1}
                    </span>
                    <span className="text-h4 text-(--text)">{month.focus}</span>
                  </div>
                  <p className="md:col-span-5 text-small text-(--text-soft)">{month.priorities}</p>
                  <p className="md:col-span-4 text-small text-(--text) flex gap-2">
                    <span className="text-(--accent) font-bold shrink-0">→</span>
                    {month.outcome}
                  </p>
                </li>
              ))}
            </ol>
            <ul className="px-6 sm:px-8 py-5 bg-stone-50 border-t border-stone-100 space-y-2">
              {LEVEL_NOTES[level].map((note) => (
                <li key={note} className="flex gap-2.5 text-small text-(--text-soft)">
                  <span className="text-gold font-bold">✦</span>
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ══════════ EXAM BOARDS ══════════ */}
      <section className="section bg-(--bg-alt)">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-eyebrow uppercase text-gold mb-3 block">Exam boards supported</span>
            <h2 className="text-h2 font-heading text-(--text) mb-4">
              Taught to your child's actual specification
            </h2>
            <p className="text-body-lg text-(--text-soft)">
              We confirm the exact qualification and specification before placement. Some boards
              have more than one specification per subject, so the board name alone isn't enough.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXAM_BOARDS.map((board) => (
              <div
                key={board.name}
                className="p-6 rounded-3xl bg-white border border-[rgba(59,36,21,0.12)] shadow-md"
              >
                <h3 className="text-h3 font-heading text-(--text) mb-3">{board.name}</h3>
                <p className="text-body text-(--text-soft)">{board.adaptation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ WHAT PARENTS RECEIVE + WEEKLY RHYTHM ══════════ */}
      <section className="section section--spacious bg-(--bg)">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <span className="text-eyebrow uppercase text-gold mb-3 block">What parents receive</span>
            <h2 className="text-h2 font-heading text-(--text) mb-6">
              Small groups, individual attention
            </h2>
            <p className="text-body text-(--text-soft) mb-6">
              Groups of 3–5 mean students can ask questions, practise actively and still get
              individual attention from their tutor.
            </p>
            <ul className="space-y-3">
              {PARENTS_RECEIVE.map((item) => (
                <li key={item} className="flex items-start gap-3 text-body text-(--text-soft)">
                  <span className="w-5 h-5 rounded-full bg-gold/20 text-gold flex items-center justify-center font-bold text-xs shrink-0 mt-1">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
          <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white/80 aspect-video">
            <img
              src={groupStudyImg}
              alt="A small group of students studying together"
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-linear-to-t from-brown/30 via-transparent to-transparent pointer-events-none" />
            <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-eyebrow bg-white/95 text-brown shadow-xs">
              {COHORT_SIZE} per group
            </span>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-(--bg-alt) border border-[rgba(59,36,21,0.12)] shadow-md">
            <span className="text-eyebrow uppercase text-gold mb-3 block">A typical week</span>
            <h3 className="text-h3 font-heading text-(--text) mb-6">Weekly rhythm</h3>
            <dl className="space-y-5">
              {WEEKLY_RHYTHM.map((row) => (
                <div key={row.element} className="pb-5 border-b border-[rgba(59,36,21,0.08)] last:border-0 last:pb-0">
                  <dt className="text-h4 text-(--text) mb-1">{row.element}</dt>
                  <dd className="text-small text-(--text-soft)">{row.structure}</dd>
                </div>
              ))}
            </dl>
          </div>
          </div>
        </div>
      </section>

      {/* ══════════ HERITAGE LANGUAGE ══════════ */}
      <section className="section section--spacious bg-(--bg-alt)" data-theme="heritage">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-eyebrow uppercase text-(--accent) mb-3 block">
              Nigerian Heritage Language · {PROGRAMME_DATES.language}
            </span>
            <h2 className="text-h2 font-heading text-(--text) mb-4">
              A 2-month small-group language pathway
            </h2>
            <p className="text-body-lg text-(--text-soft)">
              The same 3–5 learner format, grouped by language and speaking level rather than
              school year.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-5">
              {LANGUAGES.map((lang) => (
                <span
                  key={lang}
                  className="px-3.5 py-1.5 rounded-full text-small bg-white border border-(--accent) text-(--accent) font-medium"
                >
                  {lang}
                </span>
              ))}
            </div>
            <p className="text-small text-(--text-soft) mt-3">Subject to tutor availability.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {LANGUAGE_PLAN.map((month, i) => (
              <div
                key={month.title}
                className="p-6 sm:p-7 rounded-3xl bg-white border border-[rgba(59,36,21,0.12)] shadow-md flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-xl bg-(--accent) text-white flex items-center justify-center font-bold">
                    {i + 1}
                  </span>
                  <span className="text-eyebrow uppercase text-(--accent)">{month.label}</span>
                </div>
                <h3 className="text-h3 font-heading text-(--text) mb-3">{month.title}</h3>
                <p className="text-body text-(--text-soft) mb-5">{month.workOn}</p>
                <p className="text-small text-(--text) mt-auto pt-4 border-t border-stone-100 flex gap-2">
                  <span className="text-(--accent) font-bold shrink-0">→</span>
                  {month.outcome}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white/80 aspect-16/10">
              <img
                src={heritageImg}
                alt="Child taking part in an online Nigerian language lesson"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-brown/30 via-transparent to-transparent pointer-events-none" />
            </div>

            <div className="p-6 sm:p-7 rounded-3xl bg-white/80 border border-[rgba(59,36,21,0.1)]">
              <h3 className="text-h4 text-(--text) mb-3">How we group learners</h3>
              <ul className="space-y-2.5">
                {LANGUAGE_GROUPING.map((item) => (
                  <li key={item} className="flex gap-2.5 text-small text-(--text-soft)">
                    <span className="text-(--accent) font-bold">✦</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ PROGRESS CHECKLISTS ══════════ */}
      <section className="section bg-(--bg)">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-eyebrow uppercase text-gold mb-3 block">Measurable progress</span>
            <h2 className="text-h2 font-heading text-(--text) mb-4">What we aim to achieve</h2>
            <p className="text-body-lg text-(--text-soft)">
              Each group works towards clear objectives, so you can see progress for yourself.
              These are outcome indicators, not a guarantee of a particular exam grade.
            </p>
          </div>
          <div className="space-y-3">
            {CHECKLISTS.map((list) => (
              <details
                key={list.title}
                className="group rounded-2xl bg-white border border-[rgba(59,36,21,0.12)] shadow-sm open:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-4 text-h4 text-(--text)">
                  {list.title}
                  <span className="text-gold text-xl transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <ul className="px-6 pb-5 space-y-2.5">
                  {list.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-small text-(--text-soft)">
                      <span className="w-4 h-4 rounded border-2 border-gold/60 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ PRICING ══════════ */}
      <section id="pricing" className="section section--spacious bg-(--bg-alt) scroll-mt-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-eyebrow uppercase text-gold mb-3 block">Pricing</span>
            <h2 className="text-h2 font-heading text-(--text) mb-4">Simple monthly fees</h2>
            <p className="text-body-lg text-(--text-soft)">
              Per learner, paid monthly. Groups run with a minimum of 3 and a maximum of 5
              learners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                theme: 'science',
                title: 'Science & Mathematics',
                levels: 'IGCSE · AS Level (Year 12) · A Level (Year 13)',
                price: GROUP_PRICING.science,
                dates: PROGRAMME_DATES.science,
              },
              {
                theme: 'heritage',
                title: 'Nigerian Heritage Language',
                levels: LANGUAGES.join(' · '),
                price: GROUP_PRICING.language,
                dates: PROGRAMME_DATES.language,
              },
            ].map((card) => (
              <div
                key={card.title}
                data-theme={card.theme}
                className="relative isolate flex flex-col p-7 sm:p-8 rounded-[2rem] bg-white border border-[rgba(59,36,21,0.12)] shadow-lg overflow-hidden"
              >
                <div
                  className="absolute -z-10 -top-24 -right-24 w-64 h-64 rounded-full bg-(--accent)/15 blur-3xl pointer-events-none"
                  aria-hidden="true"
                />
                <div className="pathway-card__grid -z-10" aria-hidden="true" />
                <h3 className="text-h3 font-heading text-(--text)">{card.title}</h3>
                <span className="block w-12 h-1 rounded-full bg-(--accent) mt-2.5 mb-3" aria-hidden="true" />
                <p className="text-small text-(--text-soft) mb-6">{card.levels}</p>
                <p className="mb-1">
                  <span className="text-h1 font-heading text-(--accent)">£{card.price.monthly}</span>
                  <span className="text-body text-(--text-soft)"> / learner / month</span>
                </p>
                <p className="text-small text-(--text-soft) mb-6">
                  £{card.price.total} total · {card.price.months} monthly payments
                </p>
                <ul className="space-y-2 text-small text-(--text-soft) mb-8">
                  <li className="flex gap-2.5">
                    <span className="text-gold font-bold">✦</span>
                    {card.dates}
                  </li>
                  <li className="flex gap-2.5">
                    <span className="text-gold font-bold">✦</span>
                    {COHORT_SIZE} per group
                  </li>
                  <li className="flex gap-2.5">
                    <span className="text-gold font-bold">✦</span>
                    Live online classes
                  </li>
                </ul>
                <Button to="/contact" variant="primary" className="mt-auto w-full justify-center">
                  Join a Group
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FINAL CTA ══════════ */}
      <section className="group-cta">
        <div className="consultation-cta__pattern" aria-hidden="true" />

        <div className="group-cta__content">
          <div className="group-cta__seats" aria-label="Maximum of 5 learners per group">
            <span className="group-cta__dots" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className="group-cta__dot" />
              ))}
            </span>
            <span>5 places per group</span>
          </div>

          <h2 className="group-cta__title">Places are limited to 5 per group</h2>
          <p className="group-cta__text">
            Tell us your child's qualification, subject, school year and exam board, and we'll
            find the right group for them.
          </p>

          <div className="group-cta__actions">
            <Link to="/contact" className="group-cta__primary">
              Check Availability
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group-cta__secondary"
            >
              <FaWhatsapp className="group-cta__wa-icon" aria-hidden="true" />
              <span>Speak with Us on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
