import { Link } from 'react-router-dom'
import Button from '../components/Button'
import PriceTag from '../components/PriceTag'
import { PRICING, CALENDLY_LINK, TRIAL_CLASS_LINK } from '../data/site'
import summerImg from '../assets/summer-program.png'
import { useLanguage } from '../context/LanguageContext'

export default function Home() {
  const { t } = useLanguage()

  return (
    <>
      <section className="hero-card">
        <div className="hero-card__overlay"></div>
        <div className="container hero-card__content">
          <span className="eyebrow hero-eyebrow">{t('hero_eyebrow')}</span>
          <h1 className="hero-title">{t('hero_title')}</h1>
          <p className="lede hero-lede">
            {t('hero_lede')}
          </p>
          <div className="btn-row btn-row--center">
            <Button to="/contact" variant="primary">
              {t('hero_enquire')}
            </Button>
            <Button to="/programs" variant="hero-outline">
              {t('hero_programs')}
            </Button>
          </div>
        </div>
      </section>

      <section className="py-27 bg-(--bg-alt)">
        <div className="container section-title">
          <h2>{t('year_round_title')}</h2>
          <p>
            {t('year_round_subtitle')}
          </p>
        </div>
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-7">
          <div
            data-theme="science"
            className="group relative flex flex-col justify-between px-6 py-7 md:px-8 md:py-8 rounded-2xl bg-(--bg) border border-[rgba(59,36,21,0.12)] shadow-md transition-all duration-300 ease-out hover:-translate-y-2.5 hover:scale-[1.02] hover:shadow-2xl hover:border-(--accent) overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-(--accent) scale-x-25 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center" />
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-(--bg-alt) text-(--accent) group-hover:bg-(--accent) group-hover:text-white transition-colors duration-300 mb-4">
                {t('core_academic')}
              </span>
              <h3 className="text-2xl font-bold font-heading mb-3 text-(--text)">
                {t('science_math_title')}
              </h3>
              <p className="text-sm text-(--text-soft) leading-relaxed mb-4">
                {t('science_math_desc')}
              </p>
              <ul className="space-y-2 text-sm text-(--text-soft) font-medium">
                <li className="flex items-center gap-2">{t('science_f1')}</li>
                <li className="flex items-center gap-2">{t('science_f2')}</li>
                <li className="flex items-center gap-2">{t('science_f3')}</li>
              </ul>
            </div>
            <div className="flex flex-col gap-4 mt-6 pt-5 border-t border-[rgba(59,36,21,0.08)]">
              <PriceTag price={PRICING.science} />
              <Link
                to="/programs"
                className="w-full text-center px-6 py-3.5 rounded-full border-2 border-brown font-semibold text-(--text) transition-colors duration-300 group-hover:bg-(--accent) group-hover:border-(--accent) group-hover:text-white"
              >
                {t('learn_more')}
              </Link>
            </div>
          </div>

          <div
            data-theme="heritage"
            className="group relative flex flex-col justify-between px-6 py-7 md:px-8 md:py-8 rounded-2xl bg-(--bg) border border-[rgba(59,36,21,0.12)] shadow-md transition-all duration-300 ease-out hover:-translate-y-2.5 hover:scale-[1.02] hover:shadow-2xl hover:border-(--accent) overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-(--accent) scale-x-25 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center" />
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-(--bg-alt) text-(--accent) group-hover:bg-(--accent) group-hover:text-white transition-colors duration-300 mb-4">
                {t('culture_language')}
              </span>
              <h3 className="text-2xl font-bold font-heading mb-3 text-(--text)">
                {t('heritage_title')}
              </h3>
              <p className="text-sm text-(--text-soft) leading-relaxed mb-4">
                {t('heritage_desc')}
              </p>
              <ul className="space-y-2 text-sm text-(--text-soft) font-medium">
                <li className="flex items-center gap-2">{t('heritage_f1')}</li>
                <li className="flex items-center gap-2">{t('heritage_f2')}</li>
                <li className="flex items-center gap-2">{t('heritage_f3')}</li>
              </ul>
            </div>
            <div className="flex flex-col gap-4 mt-6 pt-5 border-t border-[rgba(59,36,21,0.08)]">
              <PriceTag price={PRICING.heritage} />
              <Link
                to="/programs"
                className="w-full text-center px-6 py-3.5 rounded-full border-2 border-brown font-semibold text-(--text) transition-colors duration-300 group-hover:bg-(--accent) group-hover:border-(--accent) group-hover:text-white"
              >
                {t('learn_more')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" data-theme="science">
        <div className="container grid grid-2 items-center">
          <div className="section-title text-left" style={{ margin: 0, maxWidth: '100%' }}>
            <span className="eyebrow">{t('summer_badge')}</span>
            <h2>{t('summer_title')}</h2>
            <p>
              {t('summer_desc')}
            </p>

            <div className="btn-row" style={{ marginTop: 24 }}>
              <Button to="/summer" variant="primary">
                {t('summer_btn')}
              </Button>
            </div>
          </div>

          <div className="section-media">
            <img
              src={summerImg}
              alt="Lauraedemy Summer Intensive Program"
              className="summer-card-img"
            />
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container section-title">
          <h2>{t('why_title')}</h2>
          <p>
            {t('why_subtitle')}
          </p>
        </div>
        <div className="container">
          <ul className="check-list grid grid-3">
            <li>{t('why_p1')}</li>
            <li>{t('why_p2')}</li>
            <li>{t('why_p3')}</li>
            <li>{t('why_p4')}</li>
            <li>{t('why_p5')}</li>
            <li>{t('why_p6')}</li>
          </ul>
        </div>
      </section>

      {/* How It Works Section - Inspired by reference layout */}
      <section className="py-20 md:py-28 bg-(--bg) relative overflow-hidden">
        {/* Soft background warm glow */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-gold mb-3 block">
              {t('hiw_eyebrow')}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-(--text) mb-4">
              {t('hiw_title')}
            </h2>
            <p className="text-base text-(--text-soft) leading-relaxed">
              {t('hiw_subtitle')}
            </p>
          </div>

          {/* 2-Column Split Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Visual Composite */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Card Photo */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/60 bg-(--bg-alt) aspect-4/3 sm:aspect-square lg:aspect-4/5">
                  <img
                    src={summerImg}
                    alt="Lauraedemy 1-on-1 Tutoring Session"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-brown/40 via-transparent to-transparent" />
                </div>

                {/* Floating Pill Badge */}
                <div className="absolute top-6 -right-3 sm:-right-6 bg-gold text-brown font-bold text-xs px-4 py-2 rounded-full shadow-lg flex items-center gap-2 border border-white/80">
                  <span>{t('hiw_start_learning')}</span>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>

                {/* Overlapping Floating Mini Preview Card */}
                <div className="absolute -bottom-8 -left-3 sm:-left-6 w-64 sm:w-72 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-2xl border border-[rgba(59,36,21,0.12)]">
                  <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-stone-100">
                    <span className="text-xs font-bold text-brown uppercase tracking-wide">
                      {t('hiw_core_subjects')}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                      {t('hiw_live')}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs font-medium text-brown-soft">
                    <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-stone-50 border border-stone-100">
                      <span className="text-gold font-bold">✓</span> Science &amp; Math
                    </div>
                    <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-stone-50 border border-stone-100">
                      <span className="text-gold font-bold">✓</span> Igbo &amp; Yoruba
                    </div>
                    <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-stone-50 border border-stone-100">
                      <span className="text-gold font-bold">✓</span> GCSE / A-Level
                    </div>
                    <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-stone-50 border border-stone-100">
                      <span className="text-gold font-bold">✓</span> Efik &amp; Urhobo
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Steps Timeline */}
            <div className="lg:col-span-7 pl-0 lg:pl-6 mt-10 lg:mt-0">
              <div className="space-y-8 relative before:absolute before:left-6 before:top-8 before:bottom-8 before:w-0.5 before:bg-brown-soft/20">
                
                {/* Step 1 - Active */}
                <div className="relative flex items-start gap-6 group">
                  {/* Left Active Line Indicator */}
                  <div className="absolute -left-3 top-0 bottom-0 w-1 bg-gold rounded-full shadow-sm" />
                  
                  {/* Icon Badge */}
                  <div className="relative z-10 w-12 h-12 shrink-0 rounded-2xl bg-gold text-brown flex items-center justify-center font-bold shadow-md transition-transform duration-300 group-hover:scale-110">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>

                  {/* Text Content */}
                  <div className="pt-1">
                    <h3 className="text-xl font-bold font-heading text-(--text) mb-2 flex items-center gap-2">
                      {t('hiw_step1_title')}
                    </h3>
                    <p className="text-sm text-(--text-soft) leading-relaxed max-w-lg">
                      {t('hiw_step1_desc')}
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative flex items-start gap-6 group">
                  {/* Icon Badge */}
                  <div className="relative z-10 w-12 h-12 shrink-0 rounded-2xl bg-(--bg-alt) border border-[rgba(59,36,21,0.12)] text-(--text) flex items-center justify-center font-bold shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold/10">
                    <svg className="w-6 h-6 text-brown" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>

                  {/* Text Content */}
                  <div className="pt-1">
                    <h3 className="text-xl font-bold font-heading text-(--text) mb-2">
                      {t('hiw_step2_title')}
                    </h3>
                    <p className="text-sm text-(--text-soft) leading-relaxed max-w-lg">
                      {t('hiw_step2_desc')}
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative flex items-start gap-6 group">
                  {/* Icon Badge */}
                  <div className="relative z-10 w-12 h-12 shrink-0 rounded-2xl bg-(--bg-alt) border border-[rgba(59,36,21,0.12)] text-(--text) flex items-center justify-center font-bold shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold/10">
                    <svg className="w-6 h-6 text-brown" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>

                  {/* Text Content */}
                  <div className="pt-1">
                    <h3 className="text-xl font-bold font-heading text-(--text) mb-2">
                      {t('hiw_step3_title')}
                    </h3>
                    <p className="text-sm text-(--text-soft) leading-relaxed max-w-lg">
                      {t('hiw_step3_desc')}
                    </p>
                  </div>
                </div>

              </div>

              {/* Action Link Button */}
              <div className="mt-12 pl-0 sm:pl-18">
                <Link
                  to="/how-it-works"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-brown text-(--text) font-semibold hover:bg-gold hover:border-gold hover:text-brown transition-all duration-300"
                >
                  <span>{t('hiw_see_full')}</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width Parent Consultation CTA Section */}
      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto rounded-3xl bg-brown text-[#FAF6F0] p-6 sm:p-8 lg:p-10 relative overflow-hidden shadow-xl border border-white/10">
          {/* Ambient Glow background */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-gold/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-gold block mb-1.5">
              {t('cta_eyebrow')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white mb-5">
              {t('cta_title')}
            </h2>

            {/* 5 Compact Bullet Points */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm font-medium text-stone-200 mb-6">
              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/10">
                <span className="w-4.5 h-4.5 rounded-full bg-gold text-brown flex items-center justify-center font-extrabold text-[10px] shrink-0 mt-0.5">✓</span>
                <span>{t('cta_bullet1')}</span>
              </div>
              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/10">
                <span className="w-4.5 h-4.5 rounded-full bg-gold text-brown flex items-center justify-center font-extrabold text-[10px] shrink-0 mt-0.5">✓</span>
                <span>{t('cta_bullet2')}</span>
              </div>
              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/10">
                <span className="w-4.5 h-4.5 rounded-full bg-gold text-brown flex items-center justify-center font-extrabold text-[10px] shrink-0 mt-0.5">✓</span>
                <span>{t('cta_bullet3')}</span>
              </div>
              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/10">
                <span className="w-4.5 h-4.5 rounded-full bg-gold text-brown flex items-center justify-center font-extrabold text-[10px] shrink-0 mt-0.5">✓</span>
                <span>{t('cta_bullet4')}</span>
              </div>
              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/10 md:col-span-2">
                <span className="w-4.5 h-4.5 rounded-full bg-gold text-brown flex items-center justify-center font-extrabold text-[10px] shrink-0 mt-0.5">✓</span>
                <span>{t('cta_bullet5')}</span>
              </div>
            </div>

            {/* Action Row Underneath with Flex Space */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-white/15">
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <a
                  href={TRIAL_CLASS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gold text-brown font-bold text-xs sm:text-sm shadow-md hover:bg-amber-400 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span>{t('book_trial_class')}</span>
                </a>

                <a
                  href={CALENDLY_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/10 text-stone-200 border border-white/20 font-bold text-xs sm:text-sm hover:bg-white/20 hover:text-white transition-all duration-300"
                >
                  <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{t('cta_calendly_btn')}</span>
                </a>
              </div>

              <Link
                to="/consultation"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-300 hover:text-white transition-colors"
              >
                <span>{t('cta_details_link')}</span>
                <svg className="w-3.5 h-3.5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
