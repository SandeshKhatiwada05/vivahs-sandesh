import { useId } from 'react'

/** Fine editorial branch, drawn with a single continuous line language. */
export function BotanicalSprig({
  width = 220,
  height = 320,
  color = '#8B1E2D',
  opacity = 0.7,
  mirrored = false,
  className = '',
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 220 320"
      fill="none"
      className={className}
      aria-hidden="true"
      style={{
        opacity,
        transform: mirrored ? 'scaleX(-1)' : undefined,
        overflow: 'visible',
      }}
    >
      <path
        d="M110 316c-2-78 6-139 38-196 16-28 32-51 62-74"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M110 260c-24-8-42-26-48-48 22 3 40 14 52 34"
        stroke={color}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M119 224c20-6 35-21 41-40-20 2-35 12-45 28" stroke={color} strokeWidth="1.1" />
      <path d="M130 188c-19-10-32-27-34-47 20 6 33 19 39 37" stroke={color} strokeWidth="1.1" />
      <path d="M146 151c16-7 27-20 31-36-16 2-28 10-36 23" stroke={color} strokeWidth="1" />
      <path d="M161 119c-12-9-18-22-17-36 13 6 21 16 23 29" stroke={color} strokeWidth="1" />
      <path d="M181 85c10-7 16-18 17-31-12 3-20 11-24 22" stroke={color} strokeWidth="0.9" />
      {/* small buds */}
      <circle cx="165" cy="101" r="2.6" stroke={color} strokeWidth="1" />
      <circle cx="134" cy="143" r="2.1" stroke={color} strokeWidth="1" />
      <circle cx="188" cy="73" r="2" fill={color} opacity="0.6" />
      <path d="M55 264c9-18 24-30 43-35" stroke={color} strokeWidth="1" strokeLinecap="round" />
      <path d="M41 245c7-15 19-25 34-29" stroke={color} strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  )
}

/** A symmetrical art-nouveau botanical ornament for section dividers. */
export function BotanicalDivider({ width = 360, color = '#8B1E2D', opacity = 0.8 }) {
  return (
    <svg width={width} height={54} viewBox="0 0 360 54" fill="none" aria-hidden="true" style={{ opacity }}>
      <path d="M180 45c-14-5-25-16-27-31 12 2 21 9 27 20Z" stroke={color} strokeWidth="1.1" />
      <path d="M180 45c14-5 25-16 27-31-12 2-21 9-27 20Z" stroke={color} strokeWidth="1.1" />
      <path d="M180 45V21" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M116 45c-9-6-19-8-29-5 4-9 13-14 24-13" stroke={color} strokeWidth="1" />
      <path d="M94 40c-11 2-19 0-26-6" stroke={color} strokeWidth="0.9" strokeLinecap="round" />
      <path d="M244 45c9-6 19-8 29-5-4-9-13-14-24-13" stroke={color} strokeWidth="1" />
      <path d="M266 40c11 2 19 0 26-6" stroke={color} strokeWidth="0.9" strokeLinecap="round" />
      <path d="M35 45h55M270 45h55" stroke={color} strokeWidth="0.7" opacity="0.55" />
      <circle cx="180" cy="49" r="1.8" fill={color} />
      <circle cx="95" cy="44" r="1.2" fill={color} opacity="0.65" />
      <circle cx="265" cy="44" r="1.2" fill={color} opacity="0.65" />
    </svg>
  )
}

/** Decorative line-art lotus used by Modern and Marigold designs. */
export function LotusLine({ size = 120, color = '#8B1E2D', opacity = 0.65 }) {
  return (
    <svg width={size} height={size * 0.68} viewBox="0 0 120 82" fill="none" aria-hidden="true" style={{ opacity }}>
      <path d="M60 68C48 57 42 43 60 20c18 23 12 37 0 48Z" stroke={color} strokeWidth="1.2" />
      <path d="M58 68C44 61 30 46 27 29c17 7 27 18 33 33" stroke={color} strokeWidth="1.2" />
      <path d="M62 68c14-7 28-22 31-39-17 7-27 18-33 33" stroke={color} strokeWidth="1.2" />
      <path d="M52 68C36 65 20 54 12 40c18 1 32 9 43 23" stroke={color} strokeWidth="1" />
      <path d="M68 68c16-3 32-14 40-28-18 1-32 9-43 23" stroke={color} strokeWidth="1" />
      <path d="M18 70c26-5 58-5 84 0" stroke={color} strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  )
}

/** Delicate corner flourish that can sit on light or dark grounds. */
export function CornerFlourish({
  size = 240,
  color = '#C8A33B',
  opacity = 0.8,
  rotate = 0,
  className = '',
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ opacity, transform: `rotate(${rotate}deg)`, overflow: 'visible' }}
    >
      <path
        d="M12 14c0 66 1 115 30 148 24 27 64 39 112 46"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M12 40c18-1 33 7 42 22-18 3-33-4-42-16"
        stroke={color}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M36 14c-1 18 7 33 22 42 3-18-4-33-16-42"
        stroke={color}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M49 83c19-9 38-7 54 5-17 12-37 13-54 4"
        stroke={color}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M85 52c9 18 7 37-5 53-12-17-13-36-4-53"
        stroke={color}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M98 134c20-3 36 4 47 20-21 5-38-1-51-14"
        stroke={color}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M139 100c-4 20 3 36 19 48 6-20 0-38-13-51"
        stroke={color}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path d="M160 170c17 1 30 8 38 21-18 2-32-4-42-15" stroke={color} strokeWidth="0.9" />
      <circle cx="112" cy="92" r="2.4" stroke={color} strokeWidth="1" />
      <circle cx="150" cy="153" r="2" fill={color} opacity="0.7" />
      <circle cx="64" cy="63" r="1.8" fill={color} opacity="0.7" />
    </svg>
  )
}

/** Soft watercolour-style glow blob (pure SVG, no external image). */
export function SoftWash({ width = 500, height = 500, color = '#E7A7AE', opacity = 0.28, className = '' }) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg width={width} height={height} viewBox="0 0 500 500" fill="none" className={className} aria-hidden="true" style={{ opacity }}>
      <defs>
        <radialGradient id={`wash-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.9" />
          <stop offset="55%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="250" cy="250" rx="245" ry="210" fill={`url(#wash-${uid})`} />
    </svg>
  )
}
