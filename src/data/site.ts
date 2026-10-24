export const WHATSAPP_LINK = 'https://wa.link/ocws1i'
export const CONTACT_EMAIL = 'lauraedemy.edu.consult@gmail.com'
export const INSTAGRAM_LINK = 'https://www.instagram.com/lauraedemy.edu.consult'
export const FACEBOOK_LINK = 'https://www.facebook.com/profile.php?id=61573275959134'
export const LINKEDIN_LINK =
  'https://www.linkedin.com/company/lauraedemy-educational-consult/?viewAsMember=true'
export const LINKTREE_LINK = 'https://linktr.ee/lauraedemy.edu.consult'
export const CALENDLY_LINK =
  import.meta.env.VITE_CALENDLY_LINK || 'https://calendly.com/lauraedemy-edu-consult/parent-consultation'
export const TRIAL_CLASS_LINK =
  import.meta.env.VITE_TRIAL_CLASS_LINK || 'https://calendly.com/lauraedemy-edu-consult/book-a-trial-class'

export interface SocialLink {
  label: string
  href: string
}

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Instagram', href: INSTAGRAM_LINK },
  { label: 'Facebook', href: FACEBOOK_LINK },
  { label: 'LinkedIn', href: LINKEDIN_LINK },
  { label: 'Linktree', href: LINKTREE_LINK },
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
  { label: 'Group Classes', to: '/group-classes' },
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
  { label: 'Group Classes', to: '/group-classes' },
  { label: 'Contact', to: '/contact' },
]
