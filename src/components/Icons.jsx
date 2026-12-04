export function HorseMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 86 68" fill="none" aria-hidden="true">
      <path
        d="M16 48c8-4 13-11 18-19l-2-12 8 5 7-8 5 12c8 2 15 8 18 15l-6 3-8-7-2 15h12v5H43l2-20-9 10-9 10H14l2-9Z"
        fill="currentColor"
      />
      <path d="M8 58h70M23 58l-5 7M61 58l5 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function ArrowIcon({ direction = 'right' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ transform: direction === 'left' ? 'rotate(180deg)' : undefined }}>
      <path d="M5 12h14M14 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
