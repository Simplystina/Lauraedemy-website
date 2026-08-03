import PageHero from '../components/PageHero'
import WhatsAppButton from '../components/WhatsAppButton'
import { CALENDLY_LINK } from '../data/site'

const TOPICS = [
  "Your child's current academic challenges",
  'Learning gaps in Science, Mathematics, or a specific exam board (GCSE, A-Level, German school system)',
  'Confidence — a child who has fallen behind or lost motivation',
  'Heritage language goals for a child growing up abroad (Igbo, Yoruba, Efik, Urhobo)',
  'General guidance on where to start, even if you are not ready to enrol yet',
]

export default function Consultation() {
  return (
    <>
      <PageHero
        eyebrow="Parent Consultation"
        title="Talk to Us Before You Decide Anything"
        subtitle="A one-on-one conversation about your child's specific needs — no obligation, no pressure to enrol."
      />

      <section className="py-16 bg-(--bg) relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
            
            {/* Left Column: Topics */}
            <div className="p-8 rounded-3xl bg-(--bg-alt) border border-[rgba(59,36,21,0.12)] shadow-md flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gold mb-3 block">
                  What We'll Talk About
                </span>
                <h3 className="text-2xl font-bold font-heading text-(--text) mb-6">
                  Personalised Guidance for Your Child
                </h3>
                <ul className="space-y-4">
                  {TOPICS.map((topic) => (
                    <li key={topic} className="flex items-start gap-3 text-sm text-(--text-soft)">
                      <span className="w-5 h-5 rounded-full bg-gold/20 text-gold flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[rgba(59,36,21,0.08)]">
                <p className="text-xs text-(--text-soft) italic">
                  Note: This is a conversation, not a sales pitch — plenty of parents use it just to figure out what kind of support their child actually needs.
                </p>
              </div>
            </div>

            {/* Right Column: Direct Calendly & WhatsApp Booking */}
            <div className="p-8 rounded-3xl bg-(--bg-alt) border border-[rgba(59,36,21,0.12)] shadow-md flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gold mb-3 block">
                  Simple Online Booking
                </span>
                <h3 className="text-2xl font-bold font-heading text-(--text) mb-4">
                  Choose Your Preferred Booking Method
                </h3>
                <p className="text-sm text-(--text-soft) leading-relaxed mb-6">
                  You can schedule a live video/phone call directly on Calendly or send us a message on WhatsApp.
                </p>

                <div className="space-y-4">
                  {/* Option 1: Calendly */}
                  <a
                    href={CALENDLY_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-2xl bg-white border border-[rgba(59,36,21,0.15)] shadow-sm hover:border-gold hover:shadow-md transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gold/20 text-brown flex items-center justify-center">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-brown group-hover:text-gold transition-colors">
                          Schedule on Calendly
                        </div>
                        <div className="text-xs text-stone-500">
                          Pick a date &amp; time for a live consultation call
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-gold group-hover:translate-x-1 transition-transform">
                      Book ↗
                    </span>
                  </a>

                  {/* Option 2: WhatsApp */}
                  <div className="p-4 rounded-2xl bg-white border border-[rgba(59,36,21,0.15)] shadow-sm flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold text-brown">
                        Chat on WhatsApp
                      </div>
                      <div className="text-xs text-stone-500">
                        Fast messaging with our admissions team
                      </div>
                    </div>
                    <WhatsAppButton />
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[rgba(59,36,21,0.08)] text-center">
                <span className="text-xs font-bold text-(--text-soft)">
                  Available for UK, European &amp; Diaspora Families Worldwide
                </span>
              </div>
            </div>

          </div>

          {/* Embedded Calendly Scheduler Widget Section */}
          <div className="bg-white rounded-3xl p-6 shadow-2xl border border-[rgba(59,36,21,0.12)]">
            <div className="text-center max-w-xl mx-auto mb-6">
              <h3 className="text-2xl font-bold font-heading text-brown mb-2">
                Live Calendly Booking Widget
              </h3>
              <p className="text-xs text-stone-500">
                Select an available slot below to lock in your parent consultation.
              </p>
            </div>
            <div className="w-full rounded-2xl overflow-hidden min-h-162.5 bg-stone-50 border border-stone-200">
              <iframe
                src={`${CALENDLY_LINK}?hide_landing_page_details=1&hide_gdpr_banner=1&primary_color=3b2415`}
                width="100%"
                height="680"
                frameBorder="0"
                title="Schedule a Parent Consultation on Calendly"
                className="w-full min-h-162.5"
              />
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
