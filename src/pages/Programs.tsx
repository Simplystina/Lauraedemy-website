import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import PriceTag from '../components/PriceTag'
import { PRICING, CALENDLY_LINK, TRIAL_CLASS_LINK, WHATSAPP_LINK } from '../data/site'

const UK_EXAMS = ['AQA', 'OCR', 'Edexcel', 'IGCSE', 'GCSE', 'A-Level', 'AS-Level']
const GERMAN_LEVELS = ['Grundschule', 'Realschule', 'Gymnasium', 'Abitur Preparation']
const HERITAGE_LANGUAGES = ['Igbo', 'Yoruba', 'Efik', 'Urhobo', 'Hausa', 'Other Nigerian Languages']

export default function Programs() {

  return (
    <>
      {/* PAGE HERO */}
      <PageHero
        eyebrow="Academic &amp; Cultural Excellence"
        title="Structured 1-on-1 Online Programs"
        subtitle="Tailored Science, Mathematics &amp; Heritage Language learning built around your child's pace, curriculum, and identity — available year-round across the UK, Germany, and worldwide."
      />

      {/* SECTION 1: SCIENCE & MATHEMATICS */}
      <section id="science" className="py-16 md:py-24 bg-(--bg) relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
                🔬 Core Academic Support
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-brown leading-tight">
                Science &amp; Mathematics Tutoring
              </h2>
              <p className="text-base text-stone-600 leading-relaxed font-medium">
                Comprehensive, one-on-one live online lessons covering Physics, Chemistry, Biology, Combined Science, and Mathematics. Whether your child needs help catching up, mastering tough topics, or preparing for high-stakes exams, our experienced tutors adapt to their exact learning style.
              </p>

              {/* Feature Checklist Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-stone-200/80 shadow-xs">
                  <span className="w-5 h-5 rounded-full bg-gold text-brown flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">✓</span>
                  <span className="text-xs sm:text-sm font-semibold text-stone-700">Individualized 1-on-1 live sessions</span>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-stone-200/80 shadow-xs">
                  <span className="w-5 h-5 rounded-full bg-gold text-brown flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">✓</span>
                  <span className="text-xs sm:text-sm font-semibold text-stone-700">Exam prep &amp; grade boosting</span>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-stone-200/80 shadow-xs">
                  <span className="w-5 h-5 rounded-full bg-gold text-brown flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">✓</span>
                  <span className="text-xs sm:text-sm font-semibold text-stone-700">Help for students falling behind</span>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-stone-200/80 shadow-xs">
                  <span className="w-5 h-5 rounded-full bg-gold text-brown flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">✓</span>
                  <span className="text-xs sm:text-sm font-semibold text-stone-700">Regular parent progress reports</span>
                </div>
              </div>

              {/* Curricula Pills */}
              <div className="pt-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brown">Supported Curricula &amp; Boards:</h4>
                <div className="flex flex-wrap gap-2">
                  {UK_EXAMS.map((item) => (
                    <span key={item} className="px-3 py-1 rounded-lg bg-stone-100 border border-stone-200 text-xs font-bold text-stone-700">
                      🇬🇧 {item}
                    </span>
                  ))}
                  {GERMAN_LEVELS.map((item) => (
                    <span key={item} className="px-3 py-1 rounded-lg bg-stone-100 border border-stone-200 text-xs font-bold text-stone-700">
                      🇩🇪 {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Pricing Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-amber-200/80 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 bg-gold text-brown font-extrabold text-[10px] uppercase tracking-wider px-4 py-1.5 rounded-bl-2xl">
                  Popular Choice
                </div>

                <div>
                  <h3 className="text-xl font-bold font-heading text-brown mb-1">
                    Science &amp; Math Tuition
                  </h3>
                  <p className="text-xs text-stone-500 font-medium mb-6">
                    Structured 1-on-1 lessons tailored to your child's target grades.
                  </p>

                  <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 mb-6">
                    <PriceTag price={PRICING.science} />
                  </div>

                  <ul className="space-y-2.5 text-xs font-semibold text-stone-600 mb-8">
                    <li className="flex items-center gap-2">
                      <span className="text-gold font-bold">✓</span> Flexible weekly scheduling
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-gold font-bold">✓</span> Direct tutor interaction &amp; homework help
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-gold font-bold">✓</span> UK &amp; German syllabus aligned
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <a
                    href={TRIAL_CLASS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gold text-brown font-bold text-xs sm:text-sm shadow-md hover:bg-amber-400 transition-all duration-200"
                  >
                    <span>Book a Trial Class</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>

                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-stone-100 text-stone-700 font-bold text-xs sm:text-sm hover:bg-stone-200 transition-all duration-200 border border-stone-200"
                  >
                    <span>Enquire via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: HERITAGE LANGUAGE SCHOOL */}
      <section id="heritage" className="py-16 md:py-24 bg-(--bg-alt) relative border-t border-stone-200/60">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Pricing Card */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-gold/40 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 bg-brown text-gold font-extrabold text-[10px] uppercase tracking-wider px-4 py-1.5 rounded-bl-2xl">
                  Culture &amp; Roots
                </div>

                <div>
                  <h3 className="text-xl font-bold font-heading text-brown mb-1">
                    Heritage Language School
                  </h3>
                  <p className="text-xs text-stone-500 font-medium mb-6">
                    Interactive native language &amp; culture classes for diaspora kids.
                  </p>

                  <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 mb-6">
                    <PriceTag price={PRICING.heritage} />
                  </div>

                  <ul className="space-y-2.5 text-xs font-semibold text-stone-600 mb-8">
                    <li className="flex items-center gap-2">
                      <span className="text-gold font-bold">✓</span> Conversational speaking &amp; vocabulary
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-gold font-bold">✓</span> Native instructors &amp; cultural stories
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-gold font-bold">✓</span> Fun, engaging &amp; supportive environment
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <a
                    href={TRIAL_CLASS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gold text-brown font-bold text-xs sm:text-sm shadow-md hover:bg-amber-400 transition-all duration-200"
                  >
                    <span>Book a Trial Class</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>

                  <a
                    href={CALENDLY_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-stone-100 text-stone-700 font-bold text-xs sm:text-sm hover:bg-stone-200 transition-all duration-200 border border-stone-200"
                  >
                    <span>Schedule Consultation</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
                🌍 Language &amp; Identity
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-brown leading-tight">
                Heritage Language School
              </h2>
              <p className="text-base text-stone-600 leading-relaxed font-medium">
                Help your child build a strong connection to their roots, heritage, and family back home. Our heritage language school focuses on practical conversational speaking, listening comprehension, and cultural understanding.
              </p>

              {/* Language Pills Showcase */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brown">Languages Taught:</h4>
                <div className="flex flex-wrap gap-2.5">
                  {HERITAGE_LANGUAGES.map((lang) => (
                    <span key={lang} className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-stone-200 shadow-xs text-xs font-bold text-brown">
                      <span>🇳🇬</span>
                      <span>{lang}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Feature Checklist Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-stone-200/80 shadow-xs">
                  <span className="w-5 h-5 rounded-full bg-gold text-brown flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">✓</span>
                  <span className="text-xs sm:text-sm font-semibold text-stone-700">Native-speaking language tutors</span>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-stone-200/80 shadow-xs">
                  <span className="w-5 h-5 rounded-full bg-gold text-brown flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">✓</span>
                  <span className="text-xs sm:text-sm font-semibold text-stone-700">Speaking, reading &amp; writing skills</span>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-stone-200/80 shadow-xs">
                  <span className="w-5 h-5 rounded-full bg-gold text-brown flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">✓</span>
                  <span className="text-xs sm:text-sm font-semibold text-stone-700">Tailored for diaspora children</span>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-stone-200/80 shadow-xs">
                  <span className="w-5 h-5 rounded-full bg-gold text-brown flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">✓</span>
                  <span className="text-xs sm:text-sm font-semibold text-stone-700">Custom requests accommodated</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SUMMER PROGRAM CARD CALLOUT */}
      <section className="py-16 bg-(--bg)">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-gradient-to-r from-amber-500/10 via-amber-100/50 to-amber-500/10 rounded-3xl p-8 sm:p-12 border border-amber-200/80 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl text-center md:text-left">
              <span className="inline-block px-3 py-1 rounded-full bg-gold text-brown font-extrabold text-[10px] uppercase tracking-wider">
                Seasonal Special
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-brown">
                Summer Intensive Program
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 font-medium leading-relaxed">
                Looking for focused academic reinforcement or fun heritage language immersion during the school break? Explore our dedicated Summer Program.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to="/summer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brown text-white font-bold text-xs sm:text-sm shadow-lg hover:bg-stone-800 transition-all duration-200"
              >
                <span>See Summer Program Details</span>
                <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CONVERSION CTA BANNER */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto rounded-3xl bg-brown text-[#FAF6F0] p-8 sm:p-12 relative overflow-hidden shadow-2xl border border-white/10">
          <div className="relative z-10 text-center max-w-3xl mx-auto space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-gold block">
              Start Your Child's Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
              Ready to Book a 1-on-1 Trial Class?
            </h2>
            <p className="text-sm text-stone-300 font-medium leading-relaxed">
              Experience our structured live online teaching first-hand. Schedule a trial class or speak with our educational team today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href={TRIAL_CLASS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gold text-brown font-extrabold text-sm shadow-xl hover:bg-amber-400 transition-all duration-200"
              >
                <span>Book a Trial Class Now</span>
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>

              <a
                href={CALENDLY_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 text-white font-extrabold text-sm border border-white/20 hover:bg-white/20 transition-all duration-200"
              >
                <span>Schedule Consultation</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
