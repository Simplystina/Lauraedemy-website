import type { ReactNode } from 'react'
import Button from './Button'
import { WHATSAPP_LINK } from '../data/site'

interface WhatsAppButtonProps {
  children?: ReactNode
}

export default function WhatsAppButton({
  children = 'Contact Us on WhatsApp',
}: WhatsAppButtonProps) {
  return (
    <Button href={WHATSAPP_LINK} variant="whatsapp">
      {children}
    </Button>
  )
}
