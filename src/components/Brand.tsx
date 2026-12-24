/** mCost brand lockup: price-tag mark + wordmark + tagline. */

export function CostMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="var(--color-accent-soft)" />
      <path
        d="M12.6 2.6a2 2 0 0 1 1.4.6l6.8 6.8a2 2 0 0 1 0 2.8l-8 8a2 2 0 0 1-2.8 0l-6.8-6.8a2 2 0 0 1-.6-1.4V4a1.4 1.4 0 0 1 1.4-1.4h9.2z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="8.2"
        cy="8.2"
        r="1.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  )
}

export function Brand() {
  return (
    <div className="brand">
      <span className="brand-mark">
        <CostMark />
      </span>
      <span className="brand-text">
        <span className="brand-name">mCost</span>
        <span className="brand-tagline">Know where it goes</span>
      </span>
    </div>
  )
}