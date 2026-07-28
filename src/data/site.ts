export const WHATSAPP_LINK = 'https://wa.link/ocws1i'
export const CONTACT_EMAIL = 'lauraedemy.edu.consult@gmail.com'
export const LINKTREE_LINK = 'https://linktr.ee/lauraedemy.edu.consult'

export interface SocialLink {
  label: string
  href: string
}

// TODO: replace with direct profile URLs once the accounts are live —
// all three currently point at the Linktree since no individual handles were supplied.
export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Instagram', href: LINKTREE_LINK },
  { label: 'Facebook', href: LINKTREE_LINK },
  { label: 'LinkedIn', href: LINKTREE_LINK },
]

export interface Price {
  eur: number
  gbp: number
}

// Approximate GBP figures (rounded conversion) — shown alongside EUR since we
// serve families in both the UK and mainland Europe/Germany.
export const PRICING: Record<'science' | 'heritage', Price> = {
  science: { eur: 10, gbp: 9 },
  heritage: { eur: 8, gbp: 7 },
}

export interface NavLinkItem {
  label: string
  to: string
}

// Full site map — used by the footer so every page stays reachable.
export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Summer Program', to: '/summer' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Why Us', to: '/why-us' },
  { label: 'For Parents', to: '/for-parents' },
  { label: 'Parent Consultation', to: '/consultation' },
  { label: 'Tutors', to: '/tutors' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

// Curated subset for the header — a horizontal navbar can't hold all 11
// links without wrapping or overflowing on laptop-width screens. The rest
// stay reachable via the footer and via links from Home and other pages.
export const HEADER_NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Contact', to: '/contact' },
]
