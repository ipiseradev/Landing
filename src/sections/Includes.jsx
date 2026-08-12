import BuyButton from '../components/BuyButton'
import { IconCheck } from '../components/Icons'

const items = [
  'Mitos de nutrición más comunes, explicados de forma sencilla.',
  'Método del plato.',
  'Plan completo de alimentación de 7 días.',
  'Lista de compras organizada por categorías.',
  '8 recetas rápidas.',
  'Hábitos sostenibles.',
  'Checklist final para imprimir.',
]

export default function Includes() {
  return (
    <section id="contenido" className="section-pad bg-white">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <span className="eyebrow">Contenido</span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            28 páginas de contenido práctico
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Nada de teoría complicada ni tecnicismos: solo información clara que podés aplicar el
            mismo día.
          </p>

          <ul className="mt-8 space-y-3.5">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                  <IconCheck className="h-3.5 w-3.5" />
                </span>
                <span className="text-[15px] leading-relaxed text-ink-soft sm:text-base">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <BuyButton action="includes_buy_click" className="w-full sm:w-auto">
              VER EL EBOOK
            </BuyButton>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xs lg:max-w-sm">
          <div className="card p-4">
            <img
              src="/images/ebook-cover.svg"
              alt="Portada de la guía Comé Bien, Viví Mejor - Plan de 7 Días"
              width="600"
              height="840"
              loading="lazy"
              className="h-auto w-full rounded-2xl"
              draggable="false"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
