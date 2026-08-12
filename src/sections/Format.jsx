import { IconPhone, IconTablet, IconLaptop, IconFile } from '../components/Icons'

const devices = [
  { icon: IconPhone, label: 'Celular' },
  { icon: IconTablet, label: 'Tablet' },
  { icon: IconLaptop, label: 'Computadora' },
]

export default function Format() {
  return (
    <section id="formato" className="section-pad bg-gray-50">
      <div className="container-page">
        <div className="card overflow-hidden">
          <div className="grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
            <div>
              <span className="eyebrow">Formato</span>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
                Lo recibís directamente en formato PDF
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                Podés leer la guía desde cualquier celular, tablet o computadora. No necesitás
                instalar ningún programa especial.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {devices.map((device) => {
                  const Icon = device.icon
                  return (
                    <span
                      key={device.label}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-5 py-3 font-medium text-brand-800 ring-1 ring-brand-100"
                    >
                      <Icon className="h-5 w-5 text-brand-600" />
                      {device.label}
                    </span>
                  )
                })}
              </div>
            </div>

            <div className="rounded-3xl bg-brand-950 p-8 text-center sm:p-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-100 ring-1 ring-white/10">
                <IconFile className="h-4 w-4" />
                Importante
              </span>
              <p className="mt-6 text-2xl font-bold leading-tight text-white">
                NO ES UN LIBRO FÍSICO
              </p>
              <p className="mt-3 text-xl font-semibold text-brand-200">
                ES UN PRODUCTO DIGITAL
              </p>
              <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-brand-300">
                Se entrega en formato PDF, directamente en tu correo o mediante la plataforma de
                MercadoLibre después de confirmar la compra.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
