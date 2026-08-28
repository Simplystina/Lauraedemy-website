import { Link } from 'react-router-dom'
import Button from '../components/Button'
import PriceTag from '../components/PriceTag'
import { PRICING, CALENDLY_LINK, TRIAL_CLASS_LINK } from '../data/site'
import heroImg from '../assets/hero-bg.png'
import summerImg from '../assets/summer-program.png'
import summerLibraryImg from '../assets/summer-students-library.png'
// TODO: summer-students-desk.png was deleted from disk (never committed to git) —
// temporarily reusing learningPersonalImg below until the original is re-uploaded.
import learningPersonalImg from '../assets/learning-personal.jpg'
import scienceMathCardImg from '../assets/science-math-card.png'
import heritageCardImg from '../assets/heritage-card.jpg'
import { useLanguage } from '../context/LanguageContext'
import TriviaCard, { type TriviaFact } from '../components/TriviaCard'

const DID_YOU_KNOW_FACTS: TriviaFact[] = [
  {
    category: 'Math Minute',
    fact: 'Zero was invented independently in ancient India before spreading to the rest of the world through trade.',
    icon: 'math',
  },
  {
    category: 'Science Spark',
    fact: 'A bolt of lightning is about five times hotter than the surface of the sun.',
    icon: 'science',
  },
  {
    category: 'Heritage Fact',
    fact: 'Igbo, Yoruba, and Hausa are three of over 500 languages spoken across Nigeria today.',
    icon: 'heritage',
  },
]

export default function Home() {
  const { t } = useLanguage()

  return (
    <>
      <section
        className="relative overflow-hidden py-24 sm:py-32 text-center"
        style={{
          backgroundImage: `url(${heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(26,16,38,0.86) 0%, rgba(59,36,21,0.8) 45%, rgba(27,51,38,0.84) 100%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6 animate-fade-in-up">
          <h1
            className="font-heading font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl leading-tight mb-5"
            style={{ textShadow: "0 4px 16px rgba(0,0,0,0.35)" }}
          >
            {t("hero_title")}
          </h1>
          <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-6 max-w-2xl mx-auto">
            {t("hero_lede")}
          </p>
          <p className="text-white/75 text-sm leading-relaxed mb-9 max-w-xl mx-auto">
            {t("hero_supporting")}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg">
              {t("hero_enquire")}
            </Button>
            <Button to="/programs" variant="ghost-light" size="lg">
              {t("hero_programs")}
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction / Philosophy Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-(--bg) relative overflow-hidden">
        {/* Soft background ambient glow */}
        <div className="absolute top-1/2 -left-20 -translate-y-1/2 w-72 h-72 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Visual Image Column */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Decorative border backdrop */}
                <div className="absolute -inset-2.5 sm:-inset-3 rounded-3xl bg-linear-to-br from-gold/30 via-transparent to-brown/10 blur-xs -rotate-1 pointer-events-none" />

                {/* Main Photo Frame */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80 bg-(--bg-alt) aspect-4/3 sm:aspect-16/10 lg:aspect-4/3">
                  <img
                    src={learningPersonalImg}
                    alt="Lauraedemy children engaged in personal learning"
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-brown/35 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Floating pill badge */}
                <div className="absolute -bottom-4 right-3 sm:-bottom-5 sm:right-6 bg-white/95 backdrop-blur-md px-3.5 py-1.5 sm:py-2 rounded-xl shadow-xl border border-[rgba(59,36,21,0.12)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                  <span className="text-[11px] sm:text-xs font-bold text-brown tracking-wide">
                    {t("intro_badge")}
                  </span>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-6">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-gold mb-2.5 inline-block">
                {t("intro_eyebrow")}
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-[1.75rem] font-bold font-heading text-(--text) mb-4 leading-snug">
                {t("intro_title")}
              </h2>
              <p className="text-sm sm:text-[15px] font-normal text-(--text-soft) leading-relaxed mb-5 text-justify">
                {t("intro_body")}
              </p>

              {/* Feature highlight points */}
              <div className="space-y-2.5 mb-6">
                <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-(--text)">
                  <span className="w-5 h-5 rounded-lg bg-gold/15 text-gold flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                    ✦
                  </span>
                  <span>{t("intro_highlight1")}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-(--text)">
                  <span className="w-5 h-5 rounded-lg bg-gold/15 text-gold flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                    ✦
                  </span>
                  <span>{t("intro_highlight2")}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-(--text)">
                  <span className="w-5 h-5 rounded-lg bg-gold/15 text-gold flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                    ✦
                  </span>
                  <span>{t("intro_highlight3")}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button to="/programs" variant="primary">
                  {t("hero_programs")}
                </Button>
                <Button to="/about" variant="outline">
                  {t("learn_more")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Year-round Programs Section */}
      <section className="py-16 sm:py-24 bg-(--bg-alt) relative overflow-hidden">
        {/* Soft background ambient accent glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[36rem] h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-gold mb-3 block">
              {t("programs_preview_label")}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-(--text) mb-4 tracking-tight">
              {t("year_round_title")}
            </h2>
            <p className="text-sm sm:text-base text-(--text-soft) leading-relaxed">
              {t("year_round_subtitle")}
            </p>
          </div>

          {/* 2-Card Animated Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Card 1: Science & Mathematics Tutoring */}
            <div
              data-theme="science"
              className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-[2rem] bg-white/95 backdrop-blur-xs border border-[rgba(59,36,21,0.12)] shadow-md transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:border-(--accent) overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-(--accent) scale-x-25 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center" />
              <div>
                {/* Visual Header */}
                <div className="relative rounded-2xl overflow-hidden bg-stone-100 border border-stone-200/80 aspect-16/10 mb-6">
                  <img
                    src={scienceMathCardImg}
                    alt="Science and Mathematics Tutoring"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-brown/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/95 text-brown shadow-xs">
                      1-on-1 Online
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-(--bg-alt) text-(--accent) group-hover:bg-(--accent) group-hover:text-white transition-colors duration-300 shadow-xs">
                      {t("core_academic")}
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold font-heading mb-3 text-(--text)">
                  {t("science_math_title")}
                </h3>
                <p className="text-sm text-(--text-soft) leading-relaxed mb-5">
                  {t("science_math_desc")}
                </p>
                <ul className="space-y-2 text-sm text-(--text-soft) font-medium mb-6">
                  <li className="flex items-center gap-2.5">
                    <span className="text-gold font-bold">✦</span>{" "}
                    {t("science_f1")}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-gold font-bold">✦</span>{" "}
                    {t("science_f2")}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-gold font-bold">✦</span>{" "}
                    {t("science_f3")}
                  </li>
                </ul>
              </div>

              <div className="pt-5 border-t border-stone-100 flex flex-col gap-4">
                <PriceTag price={PRICING.science} />
                <Link
                  to="/programs"
                  className="w-full text-center px-6 py-3.5 rounded-full border-2 border-brown font-semibold text-sm text-(--text) transition-all duration-300 group-hover:bg-(--accent) group-hover:border-(--accent) group-hover:text-white group-hover:shadow-md"
                >
                  {t("learn_more")}
                </Link>
              </div>
            </div>

            {/* Card 2: Heritage Language School */}
            <div
              data-theme="heritage"
              className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-[2rem] bg-white/95 backdrop-blur-xs border border-[rgba(59,36,21,0.12)] shadow-md transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:border-(--accent) overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-(--accent) scale-x-25 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center" />
              <div>
                {/* Visual Header */}
                <div className="relative rounded-2xl overflow-hidden bg-stone-100 border border-stone-200/80 aspect-16/10 mb-6">
                  <img
                    src={heritageCardImg}
                    alt="Heritage Language School"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-brown/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/95 text-brown shadow-xs">
                      1-on-1 Live
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300 shadow-xs">
                      {t("culture_language")}
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold font-heading mb-3 text-(--text)">
                  {t("heritage_title")}
                </h3>
                <p className="text-sm text-(--text-soft) leading-relaxed mb-5">
                  {t("heritage_desc")}
                </p>
                <ul className="space-y-2 text-sm text-(--text-soft) font-medium mb-6">
                  <li className="flex items-center gap-2.5">
                    <span className="text-gold font-bold">✦</span>{" "}
                    {t("heritage_f1")}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-gold font-bold">✦</span>{" "}
                    {t("heritage_f2")}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-gold font-bold">✦</span>{" "}
                    {t("heritage_f3")}
                  </li>
                </ul>
              </div>

              <div className="pt-5 border-t border-stone-100 flex flex-col gap-4">
                <PriceTag price={PRICING.heritage} />
                <Link
                  to="/programs"
                  className="w-full text-center px-6 py-3.5 rounded-full border-2 border-brown font-semibold text-sm text-(--text) transition-all duration-300 group-hover:bg-(--accent) group-hover:border-(--accent) group-hover:text-white group-hover:shadow-md"
                >
                  {t("learn_more")}
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Link Action */}
          <div className="text-center mt-12">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-brown font-bold text-xs sm:text-sm text-(--text) transition-all duration-300 hover:bg-brown hover:text-white hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <span>{t("show_all_programs")}</span>
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Make Summer Count Section - Text Revolving Around 3-Image Composite */}
      <section
        className="py-16 sm:py-24 bg-(--bg) relative overflow-hidden"
        data-theme="science"
      >
        {/* Soft background ambient accent glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42rem] h-[28rem] bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          {/* Top Centered Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-(--accent) mb-3 inline-block">
              {t("summer_badge")}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-(--text) mb-4 tracking-tight">
              {t("summer_title")}
            </h2>
            <p className="text-sm sm:text-base text-(--text-soft) leading-relaxed">
              {t("summer_desc")}
            </p>
          </div>

          {/* Revolving Surrounding Grid: Left Cards + Center 3-Image Composite + Right Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Surrounding Points */}
            <div className="lg:col-span-3 space-y-4 sm:space-y-5 order-2 lg:order-1">
              <div className="p-4 sm:p-5 rounded-2xl bg-white/90 backdrop-blur-xs border border-[rgba(59,36,21,0.1)] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-900 flex items-center justify-center font-bold text-sm mb-2.5">
                  ✦
                </div>
                <h3 className="font-bold text-sm sm:text-base text-(--text) mb-1">
                  Science &amp; Mathematics
                </h3>
                <p className="text-xs text-(--text-soft) leading-relaxed">
                  Catch up on key concepts and get ahead for the upcoming school
                  year.
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/90 backdrop-blur-xs border border-[rgba(59,36,21,0.1)] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-sm mb-2.5">
                  ✦
                </div>
                <h3 className="font-bold text-sm sm:text-base text-(--text) mb-1">
                  Flexible Weekly Sessions
                </h3>
                <p className="text-xs text-(--text-soft) leading-relaxed">
                  Scheduled around family travel, holidays, and summer
                  activities.
                </p>
              </div>
            </div>

            {/* Center 3-Image Overlapping Deck */}
            <div className="lg:col-span-6 relative order-1 lg:order-2">
              <div className="relative mx-auto max-w-sm sm:max-w-md min-h-[320px] sm:min-h-[380px] flex items-center justify-center py-4">
                {/* Ambient Soft Center Glow */}
                <div className="absolute inset-0 bg-linear-to-tr from-(--accent)/20 via-transparent to-gold/20 rounded-full blur-2xl pointer-events-none" />

                {/* Back Left Image (Tilted Left) */}
                <div className="absolute left-0 sm:left-2 top-2 sm:top-4 w-40 sm:w-52 aspect-4/3 rounded-2xl overflow-hidden shadow-xl border-4 border-white/90 transform -rotate-8 transition-all duration-500 hover:rotate-0 hover:scale-105 hover:z-20 group">
                  <img
                    src={learningPersonalImg}
                    alt="Students Studying at Desk"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-brown/30 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Back Right Image (Tilted Right) */}
                <div className="absolute right-0 sm:right-2 bottom-2 sm:bottom-4 w-40 sm:w-52 aspect-4/3 rounded-2xl overflow-hidden shadow-xl border-4 border-white/90 transform rotate-8 transition-all duration-500 hover:rotate-0 hover:scale-105 hover:z-20 group">
                  <img
                    src={summerLibraryImg}
                    alt="Students with Books in Library"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-brown/30 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Center Front Featured Image */}
                <div className="relative z-10 w-48 sm:w-60 aspect-4/3 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white transform transition-all duration-500 hover:scale-105 group">
                  <img
                    src={summerImg}
                    alt="Lauraedemy Summer Intensive Program"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-brown/25 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Right Surrounding Points */}
            <div className="lg:col-span-3 space-y-4 sm:space-y-5 order-3">
              <div className="p-4 sm:p-5 rounded-2xl bg-white/90 backdrop-blur-xs border border-[rgba(59,36,21,0.1)] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold text-sm mb-2.5">
                  ✦
                </div>
                <h3 className="font-bold text-sm sm:text-base text-(--text) mb-1">
                  Heritage Immersion
                </h3>
                <p className="text-xs text-(--text-soft) leading-relaxed">
                  Interactive 3x/week sessions in Igbo, Yoruba, Efik, and
                  Urhobo.
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/90 backdrop-blur-xs border border-[rgba(59,36,21,0.1)] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-900 flex items-center justify-center font-bold text-sm mb-2.5">
                  ✦
                </div>
                <h3 className="font-bold text-sm sm:text-base text-(--text) mb-1">
                  Confidence &amp; Mastery
                </h3>
                <p className="text-xs text-(--text-soft) leading-relaxed">
                  Start the new term prepared, self-assured, and ahead of the
                  curve.
                </p>
              </div>
            </div>
          </div>

          {/* Centered Explore Button with dynamic hover color transition */}
          <div className="text-center mt-12 sm:mt-14">
            <Link
              to="/summer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-300 bg-gold text-brown shadow-md hover:bg-[#4b2675] hover:text-white hover:border-[#4b2675] hover:shadow-xl hover:shadow-purple-900/25 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>{t("summer_btn")}</span>
              <svg
                className="w-4 h-4 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="why-showcase">
        <div className="why-showcase__texture" aria-hidden="true" />
        <div className="why-showcase__inner">
          <div className="why-showcase__intro">
            <h2 className="why-showcase__title">{t("why_title")}</h2>
            <p className="why-showcase__subtitle">{t("why_subtitle")}</p>
          </div>

          <div className="why-showcase__trivia">
            <TriviaCard facts={DID_YOU_KNOW_FACTS} />
          </div>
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
              {t("hiw_eyebrow")}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-(--text) mb-4">
              {t("hiw_title")}
            </h2>
            <p className="text-base text-(--text-soft) leading-relaxed">
              {t("hiw_subtitle")}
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
                  <span>{t("hiw_start_learning")}</span>
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </div>

                {/* Overlapping Floating Mini Preview Card */}
                <div className="absolute -bottom-8 -left-3 sm:-left-6 w-64 sm:w-72 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-2xl border border-[rgba(59,36,21,0.12)]">
                  <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-stone-100">
                    <span className="text-xs font-bold text-brown uppercase tracking-wide">
                      {t("hiw_core_subjects")}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                      {t("hiw_live")}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs font-medium text-brown-soft">
                    <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-stone-50 border border-stone-100">
                      <span className="text-gold font-bold">✓</span> Science
                      &amp; Math
                    </div>
                    <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-stone-50 border border-stone-100">
                      <span className="text-gold font-bold">✓</span> Igbo &amp;
                      Yoruba
                    </div>
                    <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-stone-50 border border-stone-100">
                      <span className="text-gold font-bold">✓</span> GCSE /
                      A-Level
                    </div>
                    <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-stone-50 border border-stone-100">
                      <span className="text-gold font-bold">✓</span> Efik &amp;
                      Urhobo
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
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                  </div>

                  {/* Text Content */}
                  <div className="pt-1">
                    <h3 className="text-xl font-bold font-heading text-(--text) mb-2 flex items-center gap-2">
                      {t("hiw_step1_title")}
                    </h3>
                    <p className="text-sm text-(--text-soft) leading-relaxed max-w-lg">
                      {t("hiw_step1_desc")}
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative flex items-start gap-6 group">
                  {/* Icon Badge */}
                  <div className="relative z-10 w-12 h-12 shrink-0 rounded-2xl bg-(--bg-alt) border border-[rgba(59,36,21,0.12)] text-(--text) flex items-center justify-center font-bold shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold/10">
                    <svg
                      className="w-6 h-6 text-brown"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  </div>

                  {/* Text Content */}
                  <div className="pt-1">
                    <h3 className="text-xl font-bold font-heading text-(--text) mb-2">
                      {t("hiw_step2_title")}
                    </h3>
                    <p className="text-sm text-(--text-soft) leading-relaxed max-w-lg">
                      {t("hiw_step2_desc")}
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative flex items-start gap-6 group">
                  {/* Icon Badge */}
                  <div className="relative z-10 w-12 h-12 shrink-0 rounded-2xl bg-(--bg-alt) border border-[rgba(59,36,21,0.12)] text-(--text) flex items-center justify-center font-bold shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold/10">
                    <svg
                      className="w-6 h-6 text-brown"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>

                  {/* Text Content */}
                  <div className="pt-1">
                    <h3 className="text-xl font-bold font-heading text-(--text) mb-2">
                      {t("hiw_step3_title")}
                    </h3>
                    <p className="text-sm text-(--text-soft) leading-relaxed max-w-lg">
                      {t("hiw_step3_desc")}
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
                  <span>{t("hiw_see_full")}</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Book a Free Consultation CTA Section */}
      <section className="consultation-cta">
        <div className="consultation-cta__card">
          <div className="consultation-cta__pattern" aria-hidden="true" />
          <div
            className="consultation-cta__glow consultation-cta__glow--top"
            aria-hidden="true"
          />
          <div
            className="consultation-cta__glow consultation-cta__glow--bottom"
            aria-hidden="true"
          />

          <div className="consultation-cta__content">
            <span className="consultation-cta__eyebrow">
              {t("cta_eyebrow")}
            </span>
            <h2 className="consultation-cta__title">{t("cta_title")}</h2>

            <ul className="consultation-cta__list">
              {[
                t("cta_bullet1"),
                t("cta_bullet2"),
                t("cta_bullet3"),
                t("cta_bullet4"),
                t("cta_bullet5"),
              ].map((bullet) => (
                <li key={bullet} className="consultation-cta__item">
                  <span className="consultation-cta__check">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="consultation-cta__actions">
              <a
                href={TRIAL_CLASS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="consultation-cta__primary"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
                <span>{t("book_trial_class")}</span>
              </a>

              <a
                href={CALENDLY_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="consultation-cta__secondary"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span>{t("cta_calendly_btn")}</span>
              </a>
            </div>

            <Link to="/consultation" className="consultation-cta__link">
              {/* <span>{t("cta_details_link")}</span> */}
              {/* <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg> */}
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container section-title">
          <h2>{t("final_cta_title")}</h2>
          <p>{t("final_cta_body")}</p>
        </div>
        <div className="container btn-row btn-row--center">
          <Button to="/contact" variant="primary">
            {t("hero_enquire")}
          </Button>
          <Button to="/programs" variant="outline">
            {t("hero_programs")}
          </Button>
        </div>
      </section>
    </>
  );
}
