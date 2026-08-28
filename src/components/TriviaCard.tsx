import { useState, type ReactNode } from 'react'

export type TriviaIconName = 'sunburst' | 'math' | 'science' | 'heritage'

export interface TriviaFact {
  /** Small eyebrow label, e.g. "Math Minute", "Science Spark", "Heritage Fact" */
  category: string
  /** The trivia text itself — keep it to 1–2 short lines */
  fact: string
  /** Which fine-line badge icon to show. Defaults to 'sunburst'. */
  icon?: TriviaIconName
}

interface TriviaCardProps {
  facts: TriviaFact[]
  className?: string
}

function SunburstIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="8" stroke="var(--color-terracotta)" strokeWidth="1.4" />
      <circle cx="24" cy="24" r="12.5" stroke="var(--color-gold)" strokeWidth="1.1" opacity="0.6" />
      <circle cx="24" cy="24" r="17" stroke="var(--color-brown)" strokeWidth="0.9" opacity="0.35" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        const x1 = 24 + Math.cos(angle) * 19.5
        const y1 = 24 + Math.sin(angle) * 19.5
        const x2 = 24 + Math.cos(angle) * 22.5
        const y2 = 24 + Math.sin(angle) * 22.5
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--color-terracotta)"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.5"
          />
        )
      })}
      <circle cx="24" cy="24" r="3.3" fill="var(--color-gold)" />
    </svg>
  )
}

function MathIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <line x1="12" y1="16" x2="36" y2="16" stroke="var(--color-terracotta)" strokeWidth="2" strokeLinecap="round" />
      <line x1="18" y1="16" x2="16" y2="34" stroke="var(--color-terracotta)" strokeWidth="2" strokeLinecap="round" />
      <line x1="30" y1="16" x2="32" y2="34" stroke="var(--color-terracotta)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="34" r="1.6" fill="var(--color-terracotta)" />
      <circle cx="32" cy="34" r="1.6" fill="var(--color-terracotta)" />
      <circle cx="24" cy="24" r="17" stroke="var(--color-gold)" strokeWidth="1.1" opacity="0.45" />
    </svg>
  )
}

function ScienceIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <ellipse cx="24" cy="24" rx="18" ry="7" stroke="var(--color-terracotta)" strokeWidth="1.4" />
      <ellipse cx="24" cy="24" rx="18" ry="7" stroke="var(--color-terracotta)" strokeWidth="1.4" transform="rotate(60 24 24)" />
      <ellipse cx="24" cy="24" rx="18" ry="7" stroke="var(--color-gold)" strokeWidth="1.2" opacity="0.7" transform="rotate(120 24 24)" />
      <circle cx="24" cy="24" r="3" fill="var(--color-terracotta)" />
    </svg>
  )
}

const ICONS: Record<TriviaIconName, () => ReactNode> = {
  sunburst: SunburstIcon,
  heritage: SunburstIcon,
  math: MathIcon,
  science: ScienceIcon,
}

export default function TriviaCard({ facts, className = '' }: TriviaCardProps) {
  const [index, setIndex] = useState(0)

  if (facts.length === 0) return null

  const current = facts[Math.min(index, facts.length - 1)]
  const Icon = ICONS[current.icon ?? 'sunburst']

  return (
    <div className={`trivia-card ${className}`.trim()}>
      <div className="trivia-card__inner">
        <span className="trivia-card__badge">
          <Icon />
        </span>
        <span className="trivia-card__eyebrow">{current.category}</span>
        <p className="trivia-card__fact">{current.fact}</p>

        {facts.length > 1 && (
          <div className="trivia-card__footer">
            <div className="trivia-card__dots">
              {facts.map((f, i) => (
                <button
                  key={f.category + f.fact}
                  type="button"
                  aria-label={`Show fact ${i + 1} of ${facts.length}`}
                  aria-current={i === index}
                  className={`trivia-card__dot${i === index ? ' trivia-card__dot--active' : ''}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className="trivia-card__next"
              onClick={() => setIndex((i) => (i + 1) % facts.length)}
            >
              Next fact →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
