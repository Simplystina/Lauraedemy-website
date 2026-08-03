import PageHero from '../components/PageHero'
import Button from '../components/Button'
import WhatsAppButton from '../components/WhatsAppButton'
import summerImg from '../assets/summer-program.png'

const DETAILED_STEPS = [
  {
    number: '01',
    title: 'Initial Contact & Free Enquiry',
    badge: 'Step 1',
    description:
      "Reach out via WhatsApp or our consultation form. Tell us about your child's age, target curriculum (GCSE, A-Level, German school system), or heritage language goals (Igbo, Yoruba, Efik, Urhobo).",
    highlights: ['Fast response within 24 hours', 'Zero upfront obligation'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Learning Need Assessment',
    badge: 'Step 2',
    description:
      "We discuss your child's current academic performance, learning gaps, confidence level, or target exam grades to pinpoint their exact learning requirements.",
    highlights: ['Curriculum-aligned objectives', 'Tailored learning pace'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Custom Program Recommendation',
    badge: 'Step 3',
    description:
      'We propose a structured plan — whether that is weekly 1-on-1 Science & Math tutoring, Heritage Language School, or an intensive exam preparation module.',
    highlights: ['Transparent flat pricing', 'Flexible weekly scheduling'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Dedicated Tutor Matching',
    badge: 'Step 4',
    description:
      'Your child is paired with an experienced UK/German curriculum specialist or native Nigerian language tutor who matches their personality and pace.',
    highlights: ['Verified subject experts', 'Native language speakers'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    number: '05',
    title: '1-on-1 Live Online Sessions',
    badge: 'Step 5',
    description:
      'Classes take place in our interactive online classroom with live whiteboards, screen sharing, and engaging learning materials.',
    highlights: ['1-on-1 undivided focus', 'Interactive digital tools'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    number: '06',
    title: 'Regular Parent Progress Reports',
    badge: 'Step 6',
    description:
      'Parents receive transparent updates after lessons, highlighting topics covered, homework performance, and confidence improvements.',
    highlights: ['Honest progress tracking', 'Direct line to your tutor'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="Clear & Transparent Process"
        title="How It Works"
        subtitle="We know clarity matters to parents — here is exactly what happens from your first enquiry to regular progress reports."
      />

      {/* Main Process Section */}
      <section className="py-20 bg-(--bg) relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Top Visual Banner Composite */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/60 bg-(--bg-alt) aspect-4/3 sm:aspect-square">
                  <img
                    src={summerImg}
                    alt="Lauraedemy 1-on-1 Tutoring Session"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-brown/40 via-transparent to-transparent" />
                </div>

                <div className="absolute top-6 -right-3 sm:-right-6 bg-gold text-brown font-bold text-xs px-4 py-2 rounded-full shadow-lg border border-white/80">
                  <span>Simple 6-Step Journey</span>
                </div>

                <div className="absolute -bottom-6 -left-3 sm:-left-6 w-64 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-[rgba(59,36,21,0.12)]">
                  <span className="text-xs font-bold text-brown block mb-1">
                    Family-First Quality
                  </span>
                  <p className="text-xs text-brown-soft leading-relaxed">
                    Designed specifically for parents seeking structured academic support &amp; heritage language immersion.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-gold mb-2 block">
                Structured &amp; Personalised
              </span>
              <h2 className="text-3xl font-bold font-heading text-(--text) mb-4">
                Designed Around Your Family's Schedule
              </h2>
              <p className="text-sm text-(--text-soft) leading-relaxed mb-6">
                At Lauraedemy, we take out all the stress of finding qualified tutors. From curriculum alignment to progress monitoring, our 6-step framework guarantees consistency and excellence.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-(--bg-alt) border border-[rgba(59,36,21,0.1)]">
                  <div className="text-lg font-bold text-gold mb-1">1-on-1 Personalised</div>
                  <div className="text-xs text-(--text-soft)">Focused attention tailored to your child's pace.</div>
                </div>
                <div className="p-4 rounded-xl bg-(--bg-alt) border border-[rgba(59,36,21,0.1)]">
                  <div className="text-lg font-bold text-gold mb-1">Parent Visibility</div>
                  <div className="text-xs text-(--text-soft)">Regular updates after every session.</div>
                </div>
              </div>
            </div>
          </div>

          {/* 6 Step Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DETAILED_STEPS.map((step) => (
              <div
                key={step.number}
                className="group relative flex flex-col justify-between p-8 rounded-2xl bg-(--bg-alt) border border-[rgba(59,36,21,0.12)] shadow-md transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl hover:border-(--accent) overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-(--accent) scale-x-25 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-gold/20 text-brown flex items-center justify-center font-bold group-hover:bg-gold transition-colors duration-300">
                      {step.icon}
                    </div>
                    <span className="text-2xl font-black text-gold opacity-50 font-heading">
                      {step.number}
                    </span>
                  </div>

                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-gold/10 text-gold mb-3">
                    {step.badge}
                  </span>

                  <h3 className="text-xl font-bold font-heading text-(--text) mb-3">
                    {step.title}
                  </h3>

                  <p className="text-xs text-(--text-soft) leading-relaxed mb-5">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[rgba(59,36,21,0.08)] space-y-1.5">
                  {step.highlights.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs font-medium text-(--text)">
                      <span className="text-gold font-bold">✓</span> {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Consultation CTA Banner */}
      <section className="py-16 bg-(--bg-alt) border-t border-[rgba(59,36,21,0.1)]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-gold mb-2 block">
            Get Started Today
          </span>
          <h2 className="text-3xl font-extrabold font-heading text-(--text) mb-4">
            Ready to Support Your Child's Learning?
          </h2>
          <p className="text-sm text-(--text-soft) max-w-xl mx-auto leading-relaxed mb-8">
            Reach out to us directly for a free consultation. We will discuss your goals and match your child with the perfect tutor.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <WhatsAppButton>Book a Free Consultation</WhatsAppButton>
            <Button to="/contact" variant="outline">
              Send an Enquiry
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
