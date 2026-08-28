import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

export type ButtonVariant =
  | 'primary'      // gold bg + brown text  — for light page backgrounds
  | 'outline'      // transparent + brown border — for light page backgrounds
  | 'light'        // white bg + brown text  — for dark panel backgrounds
  | 'ghost-light'  // transparent + white border + white text — for dark panels
  | 'dark'         // brown bg + white text  — for gold/warm backgrounds
  | 'hero-outline' // alias kept for hero section
  | 'whatsapp'     // green bg

export type ButtonSize = 'sm' | 'md' | 'lg'

interface BaseProps {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
  className?: string
  icon?: ReactNode
}

interface LinkProps extends BaseProps, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children'> {
  to: string
  href?: never
  type?: never
  disabled?: never
}

interface ExternalProps extends BaseProps, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children'> {
  href: string
  to?: never
  type?: never
  disabled?: never
}

interface ButtonElProps extends BaseProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> {
  to?: never
  href?: never
}

type ButtonProps = LinkProps | ExternalProps | ButtonElProps

const variantClass: Record<ButtonVariant, string> = {
  primary:      'site-btn site-btn--primary',
  outline:      'site-btn site-btn--outline',
  light:        'site-btn site-btn--light',
  'ghost-light':'site-btn site-btn--ghost-light',
  dark:         'site-btn site-btn--dark',
  'hero-outline':'site-btn site-btn--ghost-light',
  whatsapp:     'site-btn site-btn--whatsapp',
}

const sizeClass: Record<ButtonSize, string> = {
  sm: 'site-btn--sm',
  md: '',
  lg: 'site-btn--lg',
}

export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  children,
  icon,
  className = '',
  ...rest
}: ButtonProps) {
  const classes = [
    variantClass[variant],
    sizeClass[size],
    className,
  ].filter(Boolean).join(' ')

  const inner = (
    <>
      {children}
      {icon && <span className="site-btn__icon">{icon}</span>}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {inner}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {inner}
      </a>
    )
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {inner}
    </button>
  )
}
