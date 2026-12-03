import { useId } from 'react'

export function Rose({
  size = 74,
  outer = '#D96D85',
  mid = '#E794A4',
  inner = '#F5C2CA',
  core = '#A94C63',
  className = '',
  style,
  x,
  y,
}) {
  return (
    <svg width={size} height={size} x={x} y={y} viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      {Array.from({ length: 8 }).map((_, index) => (
        <ellipse
          key={index}
          cx="50"
          cy="27"
          rx="12"
          ry="20"
          fill={outer}
          stroke={core}
          strokeWidth="0.7"
          opacity="0.95"
          transform={`rotate(${index * 45} 50 50)`}
        />
      ))}
      {Array.from({ length: 7 }).map((_, index) => (
        <ellipse
          key={index}
          cx="50"
          cy="34"
          rx="9.5"
          ry="15"
          fill={mid}
          transform={`rotate(${index * 51.4 + 20} 50 50)`}
        />
      ))}
      {Array.from({ length: 5 }).map((_, index) => (
        <ellipse
          key={index}
          cx="50"
          cy="41"
          rx="6"
          ry="10"
          fill={inner}
          transform={`rotate(${index * 72 + 25} 50 50)`}
        />
      ))}
      <path d="M50 42c7 4 7 12 0 16-7-4-7-12 0-16Z" fill={core} opacity="0.85" />
      <circle cx="50" cy="50" r="4" fill={inner} opacity="0.7" />
    </svg>
  )
}

export function RoseCluster({ scale = 1, style, className = '', cream = false }) {
  const outer = cream ? '#EDD9B6' : '#C95B74'
  const mid = cream ? '#F4E8D1' : '#E28CA0'
  const inner = cream ? '#FBF4E6' : '#F3BCC7'
  const core = cream ? '#BFA171' : '#9E3B55'
  return (
    <div className={className} style={{ position: 'relative', width: 160 * scale, height: 132 * scale, ...style }} aria-hidden="true">
      <svg width={150 * scale} height={110 * scale} viewBox="0 0 150 110" fill="none" style={{ position: 'absolute', left: 4 * scale, top: 14 * scale }}>
        <path d="M6 70c24-17 45-16 66-4 23-17 46-16 72 2" stroke="#5B7348" strokeWidth="2.2" />
        <path d="M28 58c-7-13-5-25 4-34 11 5 15 16 10 29M80 52c2-13 10-22 22-25 4 12-2 23-14 30M113 62c8-11 19-16 31-13-1 13-10 22-23 24" fill="#6F855A" />
        <path d="M22 76c-4-13 2-24 13-29 6 12 2 23-8 31M96 78c7-11 18-15 29-12-2 12-11 20-24 22" fill="#597244" />
      </svg>
      <Rose size={65 * scale} outer={outer} mid={mid} inner={inner} core={core} style={{ position: 'absolute', left: 0, top: 34 * scale }} />
      <Rose size={82 * scale} outer={outer} mid={mid} inner={inner} core={core} style={{ position: 'absolute', left: 46 * scale, top: 4 * scale }} />
      <Rose size={56 * scale} outer={outer} mid={mid} inner={inner} core={core} style={{ position: 'absolute', left: 98 * scale, top: 44 * scale }} />
      <Rose size={39 * scale} outer={outer} mid={mid} inner={inner} core={core} style={{ position: 'absolute', left: 50 * scale, top: 82 * scale }} />
    </div>
  )
}

/** Hanging ornamental temple bell with chain and flower swag. */
export function TempleBell({ width = 116, flip = false, color = '#D9B36A', className = '', style }) {
  return (
    <svg
      width={width}
      height={width * 2.2}
      viewBox="0 0 120 264"
      fill="none"
      className={className}
      style={{ transform: flip ? 'scaleX(-1)' : undefined, ...style }}
      aria-hidden="true"
    >
      {/* chain */}
      {Array.from({ length: 9 }).map((_, index) => (
        <g key={index} transform={`translate(60 ${10 + index * 17})`}>
          <ellipse rx="6" ry="10" stroke={color} strokeWidth="1.3" opacity="0.9" />
          <ellipse rx="6" ry="10" stroke={color} strokeWidth="1.3" opacity="0.9" transform="rotate(90)" />
        </g>
      ))}
      {/* hanging ring */}
      <circle cx="60" cy="169" r="9" stroke={color} strokeWidth="2" />
      <path d="M51 169h18" stroke={color} strokeWidth="1" opacity="0.65" />
      {/* crown of bell */}
      <path d="M47 181h26l-4 13H51Z" fill={color} opacity="0.25" stroke={color} strokeWidth="1.4" />
      <path d="M60 178v-4" stroke={color} strokeWidth="2" />
      {/* bell body */}
      <path
        d="M42 200c0-9 8-16 18-16s18 7 18 16l9 38c2 8-6 13-27 13s-29-5-27-13Z"
        fill={color}
        fillOpacity="0.14"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M39 239c8 8 34 8 42 0" stroke={color} strokeWidth="2.2" />
      <path d="M43 229c10 4 24 4 34 0" stroke={color} strokeWidth="1" opacity="0.65" />
      <path d="M60 206v22M50 210c3 10 3 17 0 24M70 210c-3 10-3 17 0 24" stroke={color} strokeWidth="0.8" opacity="0.55" />
      <circle cx="60" cy="214" r="4.5" stroke={color} strokeWidth="1.1" />
      <path d="M60 222l-2 5h4Z" fill={color} />
      {/* lotus finial */}
      <path d="M53 195c2-7 6-10 7-12 1 2 5 5 7 12" stroke={color} strokeWidth="1.2" />
      {/* clapper */}
      <path d="M60 244v10" stroke={color} strokeWidth="1.4" />
      <path d="M56 254c0 5 8 5 8 0-1-4-7-4-8 0Z" fill={color} />
      {/* flower swag beneath */}
      <g opacity="0.95">
        <path d="M34 252c-13 9-24 9-32 3M86 252c13 9 24 9 32 3" stroke="#5F7750" strokeWidth="1.3" />
        <circle cx="24" cy="252" r="5.2" fill="#B94A45" stroke="#E7C781" strokeWidth="0.8" />
        <circle cx="38" cy="259" r="4.4" fill="#F0DFC0" stroke={color} strokeWidth="0.7" />
        <circle cx="96" cy="252" r="5.2" fill="#B94A45" stroke="#E7C781" strokeWidth="0.8" />
        <circle cx="82" cy="259" r="4.4" fill="#F0DFC0" stroke={color} strokeWidth="0.7" />
      </g>
    </svg>
  )
}

/** A narrow gilded ornament used to separate royal headings. */
export function RoyalDivider({ width = 280, color = '#D9B36A', opacity = 0.85 }) {
  return (
    <svg width={width} height={34} viewBox="0 0 280 34" fill="none" aria-hidden="true" style={{ opacity }}>
      <path d="M2 17h82M196 17h82" stroke={color} strokeWidth="0.8" />
      <path d="M84 17c14 0 20-7 26-14 4 8 12 12 30 12 18 0 26-4 30-12 6 7 12 14 26 14" stroke={color} strokeWidth="1" />
      <path d="M140 12l5-7 5 7-5 8Z" stroke={color} strokeWidth="1" />
      <circle cx="140" cy="24" r="1.8" fill={color} />
      <circle cx="84" cy="17" r="2" fill={color} opacity="0.7" />
      <circle cx="196" cy="17" r="2" fill={color} opacity="0.7" />
    </svg>
  )
}

/** Fine gold foliage sprays for the top corners of the royal card. */
export function GoldFoliage({ width = 280, color = '#C8A35A', opacity = 0.72, flip = false, className = '', style }) {
  return (
    <svg
      width={width}
      height={width * 0.7}
      viewBox="0 0 280 196"
      fill="none"
      className={className}
      style={{ transform: flip ? 'scaleX(-1)' : undefined, opacity, ...style }}
      aria-hidden="true"
    >
      <path d="M4 8c33 28 58 55 79 88 16 26 33 53 60 86" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M26 24c-2-16 4-28 16-35 7 11 6 24-2 35M55 51c16-1 27 6 33 18-14 6-26 1-35-10M78 82c-8-14-7-27 3-38 10 10 11 23 4 37M106 113c15-3 27 2 35 14-13 7-25 4-37-6M132 153c-4-14 1-25 13-32 8 11 6 23-3 34" fill={color} opacity="0.34" />
      <path d="M26 24c-2-16 4-28 16-35 7 11 6 24-2 35M55 51c16-1 27 6 33 18-14 6-26 1-35-10M78 82c-8-14-7-27 3-38 10 10 11 23 4 37M106 113c15-3 27 2 35 14-13 7-25 4-37-6M132 153c-4-14 1-25 13-32 8 11 6 23-3 34" stroke={color} strokeWidth="0.9" />
      <path d="M46 66c11 1 20 7 24 17-11 3-21-1-27-10M93 130c11-4 22-2 29 7-8 8-19 8-29 1M20 54c-9-2-16-8-19-16 9-3 17 0 23 7" stroke={color} strokeWidth="0.8" opacity="0.7" />
      <circle cx="45" cy="96" r="1.6" fill={color} />
      <circle cx="100" cy="66" r="1.4" fill={color} />
      <circle cx="158" cy="178" r="1.2" fill={color} />
    </svg>
  )
}
