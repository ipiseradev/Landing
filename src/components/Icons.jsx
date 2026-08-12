const base = {
  className: 'h-6 w-6',
  'aria-hidden': true,
}

export function IconCalendar({ className = base.className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="4.5" width="18" height="16.5" rx="3" />
      <path d="M3 9h18M8 2.5v4M16 2.5v4M9.5 13.5l2 2 3-3.5" />
    </svg>
  )
}

export function IconPlate({ className = base.className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" />
      <path d="M3 12h3M18 12h3" />
    </svg>
  )
}

export function IconBasket({ className = base.className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M3.5 9h17l-1.4 10.2a2 2 0 0 1-2 1.8H6.9a2 2 0 0 1-2-1.8L3.5 9Z" />
      <path d="M8.5 9V6.5a3.5 3.5 0 0 1 7 0V9" />
      <path d="M10 13.5v3M14 13.5v3" />
    </svg>
  )
}

export function IconChefHat({ className = base.className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M6 13.5a4 4 0 0 1-.6-7.9 4.5 4.5 0 0 1 8.7-1.2 4.5 4.5 0 0 1 1.9 8.5L15 14H9l-3 .5v-1Z" />
      <path d="M6 17.5h12M8 20.5h8" />
      <circle cx="12" cy="9.5" r="0.4" fill="currentColor" />
    </svg>
  )
}

export function IconLeaf({ className = base.className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14Z" />
      <path d="M5 19c3-5 6.5-8 11-11" />
    </svg>
  )
}

export function IconChecklist({ className = base.className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="4" y="3.5" width="16" height="17" rx="3" />
      <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
      <path d="m6.8 8 .6.6 1.2-1.2M6.8 12l.6.6 1.2-1.2" strokeWidth="1.4" />
    </svg>
  )
}

export function IconPhone({ className = base.className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="7" y="2.5" width="10" height="19" rx="3" />
      <path d="M11 18.5h2" />
    </svg>
  )
}

export function IconTablet({ className = base.className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3.5" y="4" width="17" height="16" rx="3" />
      <circle cx="12" cy="17" r="0.5" fill="currentColor" />
    </svg>
  )
}

export function IconLaptop({ className = base.className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="4" y="5" width="16" height="11" rx="2.5" />
      <path d="M2.5 19.5h19M9 16.5v1a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-1" />
    </svg>
  )
}

export function IconShield({ className = base.className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 3 5 5.8v5.4c0 4.4 3 7.8 7 9.8 4-2 7-5.4 7-9.8V5.8L12 3Z" />
      <path d="m9.2 11.8 2 2 3.6-3.6" />
    </svg>
  )
}

export function IconCheck({ className = base.className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

export function IconArrowRight({ className = base.className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  )
}

export function IconFile({ className = base.className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M14 2.5H7a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7.5L14 2.5Z" />
      <path d="M14 2.5v5h5M8.5 12.5h7M8.5 16h7" />
    </svg>
  )
}

export function IconMenu({ className = base.className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}
