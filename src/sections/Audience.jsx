import BuyButton from '../components/BuyButton'
import { IconCheck } from '../components/Icons'

const items = [
  'Querés empezar a comer más saludable.',
  'Te cuesta organizar tus comidas.',
  'Necesitás ideas simples para cocinar.',
  'Querés tener una planificación semanal.',
  'Preferís cambios sostenibles antes que dietas extremas.',
  'Querés una guía práctica para consultar desde el celular.',
]

export default function Audience() {
  return (
    <section id="para-quien" className="section-pad bg-white">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="order-2 lg:order-1">
          <div className="rounded-3xl bg-gradient-to-br from-gray-50 to-white p-8 ring-1 ring-gray-200 sm:p-10">
            <span className="eyebrow">¿Para quién es?</span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
              Esta guía es para vos si...
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              No necesitás conocimientos previos. Solo ganas de organizar tus comidas de forma
              simple.
            </p>
            <div className="mt-8">
              <BuyButton action="audience_buy_click" className="w-full sm:w-auto">
                QUIERO MI GUÍA
              </BuyButton>
            </div>
          </div>
        </div>

        <ul className="order-1 grid gap-4 lg:order-2">
          {items.map((item) => (
            <li key={item} className="card flex items-center gap-4 px-5 py-4 sm:px-6">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                <IconCheck className="h-4 w-4" />
              </span>
              <p className="text-base font-medium text-ink sm:text-[17px]">{item}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
