import BuyButton from '../components/BuyButton'
import { IconFile, IconCheck, IconShield } from '../components/Icons'

export default function BuySection() {
  return (
    <section id="comprar" className="section-pad bg-white">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            Empezá a organizar tu alimentación hoy
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Accedé a la guía completa y empezá con un plan simple de 7 días.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-lg">
          <div className="card overflow-hidden text-center">
            <div className="bg-gradient-to-br from-brand-700 to-brand-900 px-8 pb-10 pt-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-100 ring-1 ring-white/15">
                <IconFile className="h-4 w-4" />
                EBOOK DIGITAL · PDF
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
                Guía de Alimentación Saludable
              </h3>
              <p className="mt-3 text-lg font-medium text-brand-200">28 páginas · Formato PDF</p>
              <p className="mt-2 text-sm text-brand-300">Plan completo de 7 días</p>
            </div>

            <div className="px-8 py-8 sm:px-10">
              <ul className="space-y-3 text-left">
                {[
                  '28 páginas de contenido práctico',
                  'Entrega digital en PDF',
                  'Lectura en cualquier dispositivo',
                ].map((label) => (
                  <li key={label} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                      <IconCheck className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[15px] font-medium text-ink-soft">{label}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl bg-gray-50 px-6 py-5 ring-1 ring-gray-100">
                <p className="text-sm font-medium uppercase tracking-wide text-ink-muted">
                  Precio
                </p>
                {/* Precio: completar cuando esté definido */}
                <p className="mt-1 text-3xl font-bold text-brand-900" aria-label="Precio próximo a confirmar">
                  $ 10.000
                </p>
              </div>

              <div className="mt-8">
                <BuyButton id="buy-button" action="buy_section_click" className="w-full text-lg">
                  COMPRAR AHORA EN MERCADOLIBRE
                </BuyButton>
                <p className="mt-3 text-sm text-ink-muted">
                  Entrega digital después de confirmar la compra.
                </p>
              </div>

              <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-800">
                <IconShield className="h-4 w-4 text-brand-600" />
                Compra procesada de forma segura por MercadoLibre
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
