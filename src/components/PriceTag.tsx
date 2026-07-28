import type { Price } from '../data/site'

interface PriceTagProps {
  price: Price
}

export default function PriceTag({ price }: PriceTagProps) {
  return (
    <p className="price-tag">
      €{price.eur} <span>/ £{price.gbp} (approx.) per hour</span>
    </p>
  )
}
