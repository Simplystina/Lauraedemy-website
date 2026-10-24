export default function EmotionalMoment() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        paddingTop: 'var(--space-section-compact)',
        paddingBottom: 'var(--space-section-compact)',
        paddingLeft: 'var(--space-container-x)',
        paddingRight: 'var(--space-container-x)',
        background:
          'linear-gradient(135deg, var(--color-brown) 0%, #2a1a0e 100%)',
      }}
    >
      {/* Subtle abstract texture — low-opacity repeating diagonal pattern, not a literal fabric image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.06,
          backgroundImage:
            'repeating-linear-gradient(45deg, var(--color-gold) 0px, var(--color-gold) 2px, transparent 2px, transparent 28px)',
        }}
      />
      <div className="relative z-10 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-10 md:gap-8 items-center text-center md:text-left">
        <div>
          <blockquote
            className="font-heading text-white text-h3"
            style={{ lineHeight: 1.3, margin: '0 0 20px' }}
          >
            Rooted in Culture. Rising in Confidence.
          </blockquote>
          <p className="text-body" style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.7 }}>
            Every lesson is a bridge — between where your child is now, and who they're
            becoming. Academic growth and cultural identity, built side by side.
          </p>
        </div>

        {/* Book + graduation cap illustration, with a trail of rising sparks —
            learning ("rooted" in the open book) leading up to achievement
            ("rising" confidence), thin line-art matching the site's SVG style. */}
        <svg
          viewBox="0 0 220 220"
          className="w-full max-w-[170px] md:max-w-[210px] h-auto mx-auto md:mx-0"
          role="img"
          aria-label="Illustration of an open book and graduation cap with rising sparks"
        >
          <g stroke="#D9A441" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* open book */}
            <path d="M100,200 L38,196 L45,178 L96,168 Z" />
            <path d="M100,200 L162,196 L155,178 L104,168 Z" />
            {/* text lines on each page */}
            <path d="M52,191 L82,187" stroke="#C7A883" strokeWidth="1.25" />
            <path d="M55,183 L85,178" stroke="#C7A883" strokeWidth="1.25" />
            <path d="M118,187 L148,191" stroke="#C7A883" strokeWidth="1.25" />
            <path d="M115,178 L145,183" stroke="#C7A883" strokeWidth="1.25" />

            {/* graduation cap */}
            <path d="M100,128 L138,146 L100,164 L62,146 Z" />
            <path d="M85,150 L115,150 L110,160 L90,160 Z" />
            {/* tassel, rising into a trail of sparks */}
            <path d="M100,146 Q120,128 133,112" />
          </g>

          <circle cx="100" cy="146" r="3" fill="#F3E4C0" />
          <circle cx="133" cy="112" r="4" fill="#D9A441" />

          {/* rising sparks trail */}
          <g fill="#D9A441">
            <circle cx="146" cy="96" r="3.5" />
            <circle cx="167" cy="64" r="2.5" />
          </g>
          <g fill="#F3E4C0">
            <circle cx="157" cy="80" r="3" />
            <circle cx="176" cy="48" r="2" />
          </g>
          <circle cx="183" cy="34" r="1.5" fill="#C7A883" />
        </svg>
      </div>
    </section>
  )
}
