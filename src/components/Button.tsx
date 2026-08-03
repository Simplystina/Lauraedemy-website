import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type ButtonVariant = 'primary' | 'outline' | 'whatsapp' | 'hero-outline'

interface ButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to?: string
  href?: string
  variant?: ButtonVariant
  children: ReactNode
}

export default function Button({
  to,
  href,
  variant = 'primary',
  children,
  ...rest
}: ButtonProps) {
  const className = `btn btn-${variant}`

  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    )
  }

  return (
    <a
      href={href}
      className={className}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      {...rest}
    >
      {children}
    </a>
  )
}
