import { NAV_LINKS } from '../config/site'
import BuyButton from '../components/BuyButton'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between sm:h-20">
        <a href="#inicio" className="flex items-center gap-2.5" aria-label="Comé Bien, Viví Mejor - Inicio">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
              <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14Z" />
              <path d="M5 19c3-5 6.5-8 11-11" />
            </svg>
          </span>
          <span className="hidden font-display text-base font-bold leading-tight text-brand-900 sm:block">
            Comé Bien, Viví Mejor
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-brand-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <BuyButton action="header_buy_click" size="sm" className="hidden px-6 sm:inline-flex">
          Comprar
        </BuyButton>

        <BuyButton action="header_buy_click" className="sm:hidden">
          Comprar
        </BuyButton>
      </div>
    </header>
  )
}
