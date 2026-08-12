import { MERCADOLIBRE_URL } from '../config/site'
import { trackPurchaseClick } from '../lib/tracking'

/**
 * Primary purchase button used across the whole landing.
 *
 * - Always opens the MercadoLibre listing in a new tab.
 * - Fires the tracking event before navigating.
 * - `action` is used to distinguish CTA positions in analytics.
 */
export default function BuyButton({
  children,
  action = 'buy_click',
  id,
  variant = 'primary',
  className = '',
  size = 'lg',
}) {
  const handleClick = () => trackPurchaseClick(action)

  const sizes = {
    lg: 'px-8 py-4 text-base sm:text-lg',
    sm: 'px-6 py-3 text-sm sm:text-base',
  }

  const variants = {
    primary: 'bg-brand-900 text-white shadow-cta hover:-translate-y-0.5 hover:bg-brand-700 focus-visible:ring-brand-300',
    secondary: 'bg-brand-100 text-brand-900 ring-1 ring-brand-200 hover:bg-brand-200 focus-visible:ring-brand-300',
    outline: 'bg-white text-ink ring-1 ring-gray-300 hover:bg-gray-50 focus-visible:ring-gray-300',
    light: 'bg-white text-brand-900 shadow-cta hover:-translate-y-0.5 hover:bg-gray-100 focus-visible:ring-gray-300',
  }

  return (
    <a
      id={id}
      href={MERCADOLIBRE_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      data-track-action={action}
      data-track-destination="mercadolibre"
      className={`btn ${variants[variant]} ${sizes[size]} font-semibold focus:outline-none focus-visible:ring-4 ${className}`}
    >
      {children}
    </a>
  )
}
