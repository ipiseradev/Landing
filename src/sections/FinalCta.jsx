import BuyButton from '../components/BuyButton'

export default function FinalCta() {
  return (
    <section id="cta-final" className="relative overflow-hidden bg-brand-950">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at top left, rgba(255,255,255,0.07), transparent 55%), radial-gradient(ellipse at bottom right, rgba(255,255,255,0.04), transparent 50%)',
        }}
      />
      <div className="container-page relative py-16 text-center sm:py-24">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Empezá con un plan simple para tu semana
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-brand-300">
          Descargá tu guía de alimentación saludable y empezá a organizar tus comidas hoy mismo.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3">
          <BuyButton action="final_cta_click" variant="light" className="w-full sm:w-auto">
            COMPRAR AHORA
          </BuyButton>
          <p className="text-sm text-brand-400">Compra segura a través de MercadoLibre · Entrega digital</p>
        </div>
      </div>
    </section>
  )
}
