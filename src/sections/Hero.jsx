import BuyButton from '../components/BuyButton'
import { IconShield, IconFile } from '../components/Icons'

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at top right, rgba(0,0,0,0.045), transparent 55%), radial-gradient(ellipse at bottom left, rgba(0,0,0,0.03), transparent 55%)',
        }}
      />

      <div className="container-page relative grid items-center gap-12 pb-16 pt-10 sm:pt-16 lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pt-20">
        <div className="text-center lg:text-left">
          <span className="eyebrow">
            <IconFile className="h-4 w-4" />
            EBOOK DIGITAL · PDF
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-brand-900 sm:text-5xl lg:text-[3.4rem]">
            Comé mejor
            <br />
            <span className="relative inline-block">
              sin complicarte
              <svg viewBox="0 0 200 9" fill="none" className="absolute -bottom-1 left-0 w-full" aria-hidden>
                <path d="M2 7C60 1 140 1 198 7" stroke="#171717" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
            <br />
            la vida
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft lg:mx-0">
            Una guía práctica de alimentación saludable con un plan completo de 7 días para
            organizar tus comidas de forma simple y realista.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
            <BuyButton id="hero-buy-button" action="hero_buy_click" className="w-full sm:w-auto">
              QUIERO MI GUÍA
            </BuyButton>
            <p className="text-sm text-ink-muted">Producto digital. Entrega en PDF.</p>
          </div>

          <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-800 ring-1 ring-brand-100">
            <IconShield className="h-4 w-4 text-brand-600" />
            Compra segura a través de MercadoLibre
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <img
            src="/images/ebook-mockup-hero.svg"
            alt="Mockup de la guía digital Comé Bien, Viví Mejor en celular, tablet y computadora"
            width="1200"
            height="900"
            loading="eager"
            className="h-auto w-full select-none"
            draggable="false"
          />
        </div>
      </div>
    </section>
  )
}
