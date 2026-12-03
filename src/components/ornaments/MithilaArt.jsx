import { useId } from 'react'

const INK = '#33201A'
const RED = '#A9362A'
const OCHRE = '#C98A2F'
const INDIGO = '#23425F'
const GREEN = '#3C6E52'
const CREAM = '#F6E7C6'

export function MithilaLotus({ size = 120, petal = RED, accent = OCHRE, ink = INK, className = '', style }) {
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 120 84" className={className} style={style} aria-hidden="true">
      <path d="M60 80C48 64 48 42 60 22c12 20 12 42 0 58Z" fill={petal} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M58 79C42 67 33 47 35 28c15 10 23 28 23 51Z" fill={accent} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M62 79c16-12 25-32 23-51-15 10-23 28-23 51Z" fill={accent} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M54 80C36 74 22 60 16 44c18 3 31 14 38 32Z" fill={petal} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M66 80c18-6 32-20 38-36-18 3-31 14-38 32Z" fill={petal} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M18 82c24-5 60-5 84 0" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M60 46c-3 8-3 16 0 24 3-8 3-16 0-24Z" fill={CREAM} opacity="0.7" />
      <circle cx="60" cy="58" r="3" fill={ink} opacity="0.45" />
      <path d="M31 72c4-6 8-9 13-10M89 72c-4-6-8-9-13-10" stroke={ink} strokeWidth="1" opacity="0.55" />
    </svg>
  )
}

export function MithilaFish({ width = 150, color = RED, accent = OCHRE, ink = INK, flip = false, className = '', style }) {
  return (
    <svg
      width={width}
      height={width * 0.48}
      viewBox="0 0 150 72"
      className={className}
      style={{ transform: flip ? 'scaleX(-1)' : undefined, ...style }}
      aria-hidden="true"
    >
      <path
        d="M12 36C31 12 76 8 101 23c8 5 14 10 19 13-5 3-11 8-19 13-25 15-70 11-89-13Z"
        fill={color}
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M120 36c8-12 15-17 23-20-1 11 0 29 0 40-8-3-15-8-23-20Z" fill={accent} stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M25 23c10 4 17 10 20 18-9 0-18-3-25-8M42 18c6 5 10 11 12 19M58 15c4 6 6 13 6 21" stroke={ink} strokeWidth="1.6" opacity="0.65" fill="none" />
      <path d="M28 26c13 3 24 8 33 16-9 4-20 6-31 6" stroke={CREAM} strokeWidth="1.2" opacity="0.6" fill="none" />
      <circle cx="96" cy="29" r="4" fill={CREAM} stroke={ink} strokeWidth="1.4" />
      <circle cx="96" cy="29" r="1.5" fill={ink} />
      <path d="M99 38c7 2 12 6 15 11" stroke={ink} strokeWidth="1.6" fill="none" />
      <path d="M49 50c8 4 18 6 30 6" stroke={ink} strokeWidth="1.3" opacity="0.45" />
      <path d="M64 36c5-2 10-2 15 0-5 2-10 2-15 0Z" fill={CREAM} opacity="0.6" />
    </svg>
  )
}

export function MithilaParrot({ width = 94, body = GREEN, wing = RED, accent = OCHRE, ink = INK, flip = false, className = '', style }) {
  return (
    <svg
      width={width}
      height={width * 1.35}
      viewBox="0 0 100 135"
      className={className}
      style={{ transform: flip ? 'scaleX(-1)' : undefined, ...style }}
      aria-hidden="true"
    >
      <path d="M53 35c13 2 24 12 27 26 4 19-5 38-21 47-12 7-24 9-36 6 9-7 15-15 18-26-12 2-22-2-28-11 11-1 19-5 24-13-7-5-10-12-8-20 3-5 7-8 12-9Z" fill={body} stroke={ink} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M53 35c-2-12 4-22 14-27 2 10-1 19-8 25Z" fill={accent} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M60 38c8 7 13 17 14 28 1 13-4 25-13 34 2-17 0-31-7-44" fill={wing} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M58 64c5 4 8 10 8 17M62 84c4 3 6 7 6 12" stroke={CREAM} strokeWidth="1.4" opacity="0.65" fill="none" />
      <circle cx="63" cy="43" r="3.4" fill={CREAM} stroke={ink} strokeWidth="1.2" />
      <circle cx="63" cy="43" r="1.2" fill={ink} />
      <path d="M68 47c7 1 10 5 9 9-3 1-7-1-10-4" fill={accent} stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M44 103c-6 10-13 18-23 23M52 104c-2 12-5 21-9 27M61 102c3 11 4 20 2 29" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M36 74c5-2 9-2 13 1M38 82c4-2 8-1 11 1" stroke={ink} strokeWidth="1.1" opacity="0.55" />
    </svg>
  )
}

export function MithilaSun({ size = 90, color = OCHRE, petal = RED, ink = INK, className = '', style }) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      <defs>
        <clipPath id={`sun-${uid}`}>
          <circle cx="50" cy="50" r="19" />
        </clipPath>
      </defs>
      {Array.from({ length: 16 }).map((_, index) => (
        <path
          key={index}
          d="M50 5l5 20-10 0Z"
          fill={index % 2 ? color : petal}
          stroke={ink}
          strokeWidth="1.2"
          transform={`rotate(${index * 22.5} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="21" fill={color} stroke={ink} strokeWidth="2" />
      <circle cx="50" cy="50" r="13" fill={petal} stroke={ink} strokeWidth="1.4" />
      <circle cx="50" cy="50" r="4" fill={CREAM} stroke={ink} strokeWidth="1" />
      <g clipPath={`url(#sun-${uid})`} stroke={CREAM} strokeWidth="0.8" opacity="0.5">
        <path d="M30 50h40M50 30v40M36 36l28 28M64 36 36 64" />
      </g>
    </svg>
  )
}

/** A full-canvas double-line Mithila frame with triangle and lotus rhythm. */
export function MithilaBorder({ width = 1080, height = 1350 }) {
  const triangles = []
  const step = 38
  const inset = 20
  for (let x = inset + 58; x < width - inset - 30; x += step) {
    triangles.push({ x, y: inset + 14, rotate: 0 })
    triangles.push({ x, y: height - inset - 14, rotate: 180 })
  }
  for (let y = inset + 58; y < height - inset - 30; y += step) {
    triangles.push({ x: inset + 14, y, rotate: 270 })
    triangles.push({ x: width - inset - 14, y, rotate: 90 })
  }
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
      <rect x={inset} y={inset} width={width - inset * 2} height={height - inset * 2} stroke={INK} strokeWidth="3" />
      <rect x={inset + 9} y={inset + 9} width={width - inset * 2 - 18} height={height - inset * 2 - 18} stroke={RED} strokeWidth="1" />
      <rect x={inset + 34} y={inset + 34} width={width - inset * 2 - 68} height={height - inset * 2 - 68} stroke={INK} strokeWidth="1.4" />
      {triangles.map((triangle, index) => (
        <path
          key={index}
          d="M-7 7L0-6 7 7Z"
          fill={index % 2 ? RED : OCHRE}
          stroke={INK}
          strokeWidth="1"
          transform={`translate(${triangle.x} ${triangle.y}) rotate(${triangle.rotate})`}
        />
      ))}
      {/* corner suns */}
      {[
        [inset + 22, inset + 22],
        [width - inset - 22, inset + 22],
        [width - inset - 22, height - inset - 22],
        [inset + 22, height - inset - 22],
      ].map(([x, y], index) => (
        <g key={index} transform={`translate(${x - 19} ${y - 19})`}>
          <MithilaSun size={38} />
        </g>
      ))}
    </svg>
  )
}
