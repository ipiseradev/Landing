import { SITE, NAV_LINKS } from '../config/site'
import BuyButton from '../components/BuyButton'

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="container-page flex flex-col items-center gap-8 py-12 pb-28 text-center sm:py-14 sm:pb-14">
        <div>
          <p className="font-display text-lg font-bold text-brand-900">{SITE.name}</p>
          <p className="mt-1 text-sm text-ink-muted">{SITE.tagline}</p>
        </div>

        <nav aria-label="Enlaces del sitio" className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {[...NAV_LINKS, { label: 'Comprar', href: '#' }].map((link) =>
            link.href === '#' ? (
              <BuyButton
                key={link.label}
                action="footer_buy_click"
                size="sm"
                variant="outline"
                className="px-5 py-2"
              >
                {link.label}
              </BuyButton>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-soft transition-colors hover:text-brand-700"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        <p className="text-xs text-ink-muted">
          © {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
