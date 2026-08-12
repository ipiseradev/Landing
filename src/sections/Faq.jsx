import FaqAccordion from '../components/FaqAccordion'

const faqs = [
  {
    q: '¿Es un libro físico?',
    a: 'No. Es un producto digital en formato PDF.',
  },
  {
    q: '¿Cómo recibo el ebook?',
    a: 'Después de confirmar la compra, recibirás el archivo PDF mediante MercadoLibre.',
  },
  {
    q: '¿Puedo verlo desde mi celular?',
    a: 'Sí. Podés leerlo desde celular, tablet o computadora.',
  },
  {
    q: '¿Cuántas páginas tiene?',
    a: 'La guía contiene 28 páginas.',
  },
  {
    q: '¿Qué incluye?',
    a: 'Incluye un plan de alimentación de 7 días, lista de compras, 8 recetas rápidas, método del plato, consejos y checklist.',
  },
  {
    q: '¿Necesito algún programa especial?',
    a: 'No. El archivo está en formato PDF y puede abrirse desde prácticamente cualquier dispositivo.',
  },
]

export default function Faq() {
  return (
    <section id="faq" className="section-pad bg-gray-50">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Preguntas frecuentes</span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            Resolvé tus dudas antes de comprar
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Todo lo que necesitás saber sobre la guía, en un solo lugar.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqs.map((faq, i) => (
            <FaqAccordion key={faq.q} question={faq.q} defaultOpen={i === 0}>
              {faq.a}
            </FaqAccordion>
          ))}
        </div>
      </div>
    </section>
  )
}
