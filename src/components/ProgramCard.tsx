import Button from './Button'

interface ProgramCardProps {
  theme: 'science' | 'heritage'
  eyebrow: string
  title: string
  description: string
  tagline?: string
  image: string
  ctaText: string
  ctaLink: string
}

export default function ProgramCard({
  theme,
  eyebrow,
  title,
  description,
  tagline,
  image,
  ctaText,
  ctaLink,
}: ProgramCardProps) {
  return (
    <div
      data-theme={theme}
      className="group relative flex flex-col overflow-hidden rounded-[20px] transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02]"
      style={{
        background: 'var(--bg)',
        border: '1px solid rgba(59, 36, 21, 0.12)',
        boxShadow: '0 10px 28px rgba(59, 36, 21, 0.1)',
      }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(59,36,21,0.65) 0%, transparent 55%)' }}
        />
        <span
          className="absolute top-4 left-4 inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full"
          style={{ background: 'var(--accent)', color: 'var(--accent-contrast, #fff)' }}
        >
          {eyebrow}
        </span>
        <h3 className="absolute bottom-4 left-4 right-4 text-white font-heading text-xl font-bold">
          {title}
        </h3>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <p style={{ color: 'var(--text-soft)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: tagline ? 8 : 20 }}>
          {description}
        </p>
        {tagline && (
          <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontStyle: 'italic', marginBottom: 20 }}>
            {tagline}
          </p>
        )}
        <div style={{ marginTop: 'auto' }}>
          <Button to={ctaLink} variant="outline">
            {ctaText} →
          </Button>
        </div>
      </div>
    </div>
  )
}
