import {
  IconCalendar,
  IconPlate,
  IconBasket,
  IconChefHat,
  IconLeaf,
  IconChecklist,
} from '../components/Icons'

const items = [
  {
    icon: IconCalendar,
    title: 'Plan de 7 días',
    text: 'Comidas organizadas para toda la semana.',
  },
  {
    icon: IconPlate,
    title: 'Método del plato',
    text: 'Aprendé a armar comidas equilibradas sin necesidad de usar una balanza.',
  },
  {
    icon: IconBasket,
    title: 'Lista de compras',
    text: 'Organizá tus compras de forma simple y práctica.',
  },
  {
    icon: IconChefHat,
    title: '8 recetas rápidas',
    text: 'Preparaciones fáciles y de menos de 30 minutos.',
  },
  {
    icon: IconLeaf,
    title: 'Hábitos sostenibles',
    text: 'Consejos para mantener una alimentación saludable sin abandonar a la segunda semana.',
  },
  {
    icon: IconChecklist,
    title: 'Checklist final',
    text: 'Una herramienta práctica para organizar tus hábitos.',
  },
]

export default function WhatYouGet() {
  return (
    <section id="que-incluye" className="section-pad bg-gray-50">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            Todo lo que necesitás para empezar
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Una guía completa pensada para que organizar tu semana sea simple, no un proyecto de vida.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon
            return (
              <li
                key={item.title}
                className="card p-6 transition-shadow duration-200 hover:shadow-card-hover sm:p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-brand-900">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{item.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
