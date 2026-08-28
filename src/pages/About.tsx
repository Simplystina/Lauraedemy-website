import Button from '../components/Button'
import aboutHeroImg from '../assets/about-hero3.png'

export default function About() {
  return (
    <div className="bg-(--bg) min-h-screen">
      {/* Main Content Container with meticulous margins and padding */}
      <div className="max-w-6xl mx-auto px-6 py-12 sm:py-16 lg:py-20 space-y-12 sm:space-y-16 lg:space-y-20">
        
        {/* 1. Header Section: Split Headline (Left) & Intro Paragraph (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-gold mb-2 block">
              About Lauraedemy
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-(--text) tracking-tight">
              About Us
            </h1>
          </div>
          <div className="lg:col-span-7 pt-1 lg:pt-3">
            <p className="text-sm sm:text-base text-(--text-soft) leading-relaxed">
              Lauraedemy Educational Consult was created with a simple but powerful belief:
              children should be supported in a way that helps them do well in school and stay
              true to who they are. We provide personalised online learning for children who
              need academic support, language support, or both.
            </p>
          </div>
        </div>

        {/* 2. Main Featured Image Frame (Clean, crisp, no dark overlays or aggressive crop) */}
        <div className="relative rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-xl border border-stone-200/80 bg-stone-50 max-h-[580px] flex items-center justify-center">
          <img
            src={aboutHeroImg}
            alt="Lauraedemy students on campus"
            className="w-full h-auto object-contain object-top"
          />
        </div>

    
       
        {/* 4. Two-Column Layout: Bold Heading & Quote (Left) + Vision, Reach & Approach (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pt-2">
          {/* Left Column: Impactful Statement & WhatsApp CTA */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-(--text) leading-tight tracking-tight">
              Building Knowledge, Confidence, and Identity All at Once.
            </h2>
            <p className="text-sm sm:text-base text-(--text-soft) leading-relaxed">
              Our approach is warm, intentional, and deeply personal. We work closely
              with families to create learning experiences that are not only effective,
              but also meaningful.
            </p>
            <div className="pt-2">
              <Button to="/contact" variant="primary">Contact Us</Button>
            </div>
          </div>

          {/* Right Column: Why We Started (Vision), Who We Work With, and Our Approach (Mission) */}
          <div className="lg:col-span-6 space-y-8">
            {/* Block 1: Why We Started */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gold mb-2 block">
                Our Vision &bull; Why We Started
              </span>
              <p className="text-xs sm:text-sm text-(--text-soft) leading-relaxed">
                Many children grow up receiving academic support, yet still miss out on
                the language, stories, and cultural connection that shape their identity.
                We saw a need for something more complete — a place where children could
                grow in confidence, succeed academically, and remain connected to home.
                Lauraedemy was built to meet that need.
              </p>
            </div>

            <div className="border-t border-stone-200/80" />

            {/* Block 2: Who We Work With */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gold mb-2 block">
                Who We Work With
              </span>
              <p className="text-xs sm:text-sm text-(--text-soft) leading-relaxed">
                We work with children across Germany, the UK, Europe, and the wider
                diaspora, offering structured one-on-one support that is shaped around
                each child's learning pace, goals, and needs.
              </p>
            </div>

            <div className="border-t border-stone-200/80" />

            {/* Block 3: Our Approach & Mission */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gold mb-2 block">
                Our Mission &bull; Personalised &bull; Structured &bull; Caring
              </span>
              <p className="text-xs sm:text-sm text-(--text-soft) leading-relaxed">
                We believe the best learning happens when children feel seen, supported,
                and understood. That is why every lesson is designed with the child in
                mind — their strengths, their challenges, and their pace.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
