import { useId } from 'react'

/**
 * A hand-drawn line-art Ganesha emblem used as a blessing mark.
 * Drawn with strokes so it inherits each template's gold / ink palette.
 */
export default function Ganesha({ size = 150, color = '#D9B36A', opacity = 1, className = '' }) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      className={className}
      aria-hidden="true"
      style={{ opacity }}
    >
      <defs>
        <radialGradient id={`ganesha-glow-${uid}`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor={color} stopOpacity="0.16" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="98" r="82" fill={`url(#ganesha-glow-${uid})`} />
      {/* outer halo */}
      <circle cx="100" cy="98" r="72" stroke={color} strokeWidth="1" opacity="0.45" />
      <circle cx="100" cy="98" r="77" stroke={color} strokeWidth="0.6" opacity="0.22" />
      {Array.from({ length: 24 }).map((_, index) => {
        const angle = (index / 24) * Math.PI * 2
        const x1 = 100 + Math.cos(angle) * 79
        const y1 = 98 + Math.sin(angle) * 79
        const x2 = 100 + Math.cos(angle) * 84
        const y2 = 98 + Math.sin(angle) * 84
        return (
          <line
            key={index}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={color}
            strokeWidth="1"
            opacity="0.42"
          />
        )
      })}

      {/* crown */}
      <path
        d="M79 54c-3-13 5-20 9-28 3 9 8 12 12 12s9-3 12-12c4 8 12 15 9 28"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M83 52h34" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M92 31c2 5 5 8 8 8s6-3 8-8"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="77" cy="57" r="3.2" stroke={color} strokeWidth="1.4" />
      <circle cx="123" cy="57" r="3.2" stroke={color} strokeWidth="1.4" />

      {/* ears */}
      <path
        d="M75 72C57 60 36 66 31 86c-6 25 14 44 34 41 10-2 15-9 16-19"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M125 72c18-12 39-6 44 14 6 25-14 44-34 41-10-2-15-9-16-19"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M70 82c-11-5-22 0-25 12-3 13 5 23 16 24"
        stroke={color}
        strokeWidth="1"
        opacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M130 82c11-5 22 0 25 12 3 13-5 23-16 24"
        stroke={color}
        strokeWidth="1"
        opacity="0.55"
        strokeLinecap="round"
      />

      {/* head */}
      <path
        d="M76 64c6-9 42-9 48 0 4 6 4 25 1 39-4 20-16 28-25 28s-21-8-25-28c-3-14-3-33 1-39Z"
        stroke={color}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* forehead tilak */}
      <path d="M97 70c0 5 3 8 3 11 0-3 3-6 3-11" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <circle cx="100" cy="86" r="2.1" fill={color} />

      {/* eyes */}
      <path d="M85 89c3-3 7-3 9 0" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M106 89c2-3 6-3 9 0" stroke={color} strokeWidth="2.2" strokeLinecap="round" />

      {/* tusks */}
      <path d="M85 112c-2 8-8 12-14 12 3 6 14 5 18-4" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M115 112c2 8 8 12 14 12-3 6-14 5-18-4" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />

      {/* trunk */}
      <path
        d="M100 96c-1 14 1 24-2 34-4 13-16 17-20 9-3-6 2-10 7-9 4 1 5 4 4 8"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M78 122c-4 3-6 8-5 13" stroke={color} strokeWidth="1" opacity="0.5" strokeLinecap="round" />

      {/* lotus base */}
      <path d="M54 158c13 9 79 9 92 0" stroke={color} strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
      <path d="M68 159c-3-9 3-17 11-18-1 8 1 14 1 18" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M132 159c3-9-3-17-11-18 1 8-1 14-1 18" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M82 160c-3-14 3-25 18-29-5 10-4 22-3 29" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M118 160c3-14-3-25-18-29 5 10 4 22 3 29" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M100 160c-5-13-1-24 0-28 1 4 5 15 0 28Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M51 165c22 8 76 8 98 0" stroke={color} strokeWidth="1" opacity="0.4" strokeLinecap="round" />
    </svg>
  )
}
