export default function BrandMark({ size = 38, className = '' }) {
  return (
    <span
      className={`brand-mark ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" width={size} height={size} fill="none">
        <rect x="1.5" y="1.5" width="45" height="45" rx="12" fill="#8B1E2D" />
        <rect
          x="4.6"
          y="4.6"
          width="38.8"
          height="38.8"
          rx="9"
          stroke="#D9B36A"
          strokeOpacity="0.75"
          strokeWidth="0.9"
        />
        <path
          d="M24 9.5c2.9 4.1 6.5 6.6 11 7.6-2.6 3.6-3.7 7.6-3.2 11.9-3-.6-5.7 0-8 1.9-2.3-1.9-5-2.5-8-1.9.5-4.3-.6-8.3-3.2-11.9 4.5-1 8.1-3.5 11-7.6Z"
          stroke="#F4D35E"
          strokeWidth="1"
          strokeLinejoin="round"
          opacity="0.9"
        />
        <circle cx="24" cy="21" r="2.1" fill="#F4D35E" />
        <path d="M17 34.5c4.8 1.6 9.2 1.6 14 0" stroke="#F4D35E" strokeWidth="1" strokeLinecap="round" opacity="0.85" />
      </svg>
    </span>
  )
}
