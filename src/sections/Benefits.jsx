const problems = [
  '¿No sabés qué comer?',
  '¿Terminás comprando cualquier cosa?',
  '¿Te cuesta organizar tus comidas?',
  '¿Empezás motivado y abandonás después de unos días?',
]

export default function Benefits() {
  return (
    <section id="beneficios" className="section-pad bg-brand-950 text-white">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Dejá de improvisar tus comidas todos los días
          </h2>
          <p className="mt-4 text-lg text-brand-200">
            Si alguno de estos problemas te suena familiar, esta guía fue pensada para vos.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {problems.map((problem) => (
            <li
              key={problem}
              className="flex items-center gap-4 rounded-2xl bg-white/5 px-6 py-5 ring-1 ring-white/10"
            >
              <span aria-hidden className="text-2xl leading-none text-brand-400">
                ?
              </span>
              <p className="text-base font-medium text-brand-50 sm:text-lg">{problem}</p>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-12 max-w-3xl rounded-3xl bg-white p-8 text-center shadow-card sm:p-12">
          <span className="eyebrow bg-brand-950 text-white ring-1 ring-brand-800">
            La solución simple
          </span>
          <p className="mt-5 text-xl font-semibold leading-relaxed text-brand-900 sm:text-2xl">
            Con esta guía tenés una estructura simple para organizar tu semana y empezar a mejorar
            tus hábitos alimenticios.
          </p>
        </div>
      </div>
    </section>
  )
}
