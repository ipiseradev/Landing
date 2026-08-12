import { useState } from 'react'

export default function FaqAccordion({ question, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = `faq-panel-${question.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`
  const buttonId = `${panelId}-button`

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-gray-100">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
        >
          <span className="text-base font-semibold text-brand-900 sm:text-lg">{question}</span>
          <span
            aria-hidden
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition-transform duration-200 ${open ? 'rotate-45' : ''}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="h-4 w-4">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className="px-5 pb-5 sm:px-6 sm:pb-6"
      >
        <p className="text-[15px] leading-relaxed text-ink-soft">{children}</p>
      </div>
    </div>
  )
}
