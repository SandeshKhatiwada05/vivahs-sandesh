import { useId } from 'react'

/**
 * A fine-line illustration of two clasped hands with mehndi details —
 * the central motif of the Crimson & Gold design.
 */
export default function ClaspedHands({ width = 340, color = '#E6C98F', opacity = 1, className = '', style }) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg
      width={width}
      height={width * (220 / 380)}
      viewBox="0 0 380 220"
      fill="none"
      className={className}
      style={{ opacity, ...style }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`hands-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.16" />
          <stop offset="55%" stopColor={color} stopOpacity="0.05" />
          <stop offset="100%" stopColor={color} stopOpacity="0.13" />
        </linearGradient>
      </defs>

      {/* decorative ground line */}
      <path d="M56 207c71-7 197-7 268 0" stroke={color} strokeWidth="0.8" opacity="0.45" strokeLinecap="round" />
      <path d="M86 212c58-4 151-4 209 0" stroke={color} strokeWidth="0.5" opacity="0.25" strokeLinecap="round" />

      {/* left sleeve */}
      <g>
        <path
          d="M34 219c22-34 46-63 77-91l31 27c-30 30-54 56-76 92Z"
          fill={`url(#hands-${uid})`}
          stroke={color}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M43 211c22-29 44-55 70-79" stroke={color} strokeWidth="0.8" opacity="0.55" />
        <path d="M60 214c20-26 40-49 63-70" stroke={color} strokeWidth="0.6" opacity="0.35" />
        {/* cuff */}
        <path d="M100 141c14-16 25-24 35-32l19 24c-12 9-23 18-35 30Z" fill={`url(#hands-${uid})`} stroke={color} strokeWidth="1.3" />
        <path d="M111 147c8-8 16-15 25-21" stroke={color} strokeWidth="0.9" />
        {[0, 1, 2].map((index) => (
          <circle key={index} cx={113 + index * 9} cy={132 - index * 7} r="1.6" fill={color} opacity="0.6" />
        ))}
        <path d="M105 139c7-7 14-13 21-18" stroke={color} strokeWidth="0.6" opacity="0.45" />
      </g>

      {/* right sleeve */}
      <g>
        <path
          d="M346 219c-22-34-46-63-77-91l-31 27c30 30 54 56 76 92Z"
          fill={`url(#hands-${uid})`}
          stroke={color}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M337 211c-22-29-44-55-70-79" stroke={color} strokeWidth="0.8" opacity="0.55" />
        <path d="M320 214c-20-26-40-49-63-70" stroke={color} strokeWidth="0.6" opacity="0.35" />
        <path d="M280 141c-14-16-25-24-35-32l-19 24c12 9 23 18 35 30Z" fill={`url(#hands-${uid})`} stroke={color} strokeWidth="1.3" />
        <path d="M269 147c-8-8-16-15-25-21" stroke={color} strokeWidth="0.9" />
        {[0, 1, 2].map((index) => (
          <circle key={index} cx={267 - index * 9} cy={132 - index * 7} r="1.6" fill={color} opacity="0.6" />
        ))}
      </g>

      {/* left hand — open, receiving */}
      <path
        d="M125 157c-8-20-5-41 9-58 10-13 26-21 42-24l30-4c11-1 19 5 21 15 2 9-3 17-13 21l-21 8c-7 3-9 8-6 14 2 5 8 7 14 5l24-8c10-3 18 2 19 11 1 8-5 15-14 18l-31 10c-17 5-31 7-41 5"
        fill={`url(#hands-${uid})`}
        stroke={color}
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M129 153c3-16 10-30 21-41 13-13 29-21 47-24" stroke={color} strokeWidth="0.7" opacity="0.45" />
      {/* thumb */}
      <path
        d="M145 107c3-12 12-21 23-24 8-2 14 2 15 9 1 8-5 15-14 19l-14 7"
        fill={`url(#hands-${uid})`}
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* right hand — clasping over */}
      <path
        d="M256 160c10-17 11-36 3-53-6-13-18-23-33-29l-28-10c-10-4-20 1-23 10-3 8 2 17 12 21l20 8c6 2 8 7 6 13-2 5-8 8-14 7l-23-6c-10-3-18 3-18 12 0 8 7 14 16 16l31 7c17 4 31 4 41 1"
        fill={`url(#hands-${uid})`}
        stroke={color}
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M252 156c-2-16-8-30-18-42-11-15-26-25-43-30" stroke={color} strokeWidth="0.7" opacity="0.45" />
      {/* fingers interlaced */}
      <path d="M167 106c14 7 27 15 37 26M158 119c16 6 30 14 41 27M151 134c17 5 33 12 44 24" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M214 89c-11 3-20 9-28 16M221 103c-12 2-23 8-32 16" stroke={color} strokeWidth="0.9" opacity="0.55" strokeLinecap="round" />
      {/* right thumb over */}
      <path
        d="M236 65c10-8 21-10 28-5 7 6 5 15-4 21l-16 10"
        fill={`url(#hands-${uid})`}
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* mehndi on the visible left hand */}
      <g opacity="0.9">
        <circle cx="151" cy="113" r="5" stroke={color} strokeWidth="0.9" />
        <circle cx="151" cy="113" r="1.5" fill={color} />
        {Array.from({ length: 6 }).map((_, index) => {
          const angle = (index / 6) * Math.PI * 2
          return (
            <path
              key={index}
              d={`M${151 + Math.cos(angle) * 7} ${113 + Math.sin(angle) * 7}c${Math.cos(angle) * 5} ${Math.sin(angle) * 5} ${Math.cos(angle) * 8} ${Math.sin(angle) * 8} ${Math.cos(angle) * 10} ${Math.sin(angle) * 10}`}
              stroke={color}
              strokeWidth="0.7"
              strokeLinecap="round"
            />
          )
        })}
        <path d="M129 137c7-3 13-3 19 1M127 146c6-2 12-1 17 2M133 156c5-2 10-1 14 2" stroke={color} strokeWidth="0.7" opacity="0.6" strokeLinecap="round" />
        <circle cx="128" cy="127" r="1.2" fill={color} opacity="0.6" />
        <circle cx="124" cy="119" r="1" fill={color} opacity="0.45" />
        <path d="M225 125c-5-3-10-4-15-2M228 135c-5-2-10-2-15 0" stroke={color} strokeWidth="0.6" opacity="0.4" strokeLinecap="round" />
      </g>

      {/* little lights / petals around the hands */}
      <g opacity="0.55">
        <path d="M91 84c4-8 12-12 20-10-2 8-8 14-16 16Z" stroke={color} strokeWidth="0.8" />
        <path d="M289 76c-4-8-12-12-20-10 2 8 8 14 16 16Z" stroke={color} strokeWidth="0.8" />
        <circle cx="110" cy="62" r="1.4" fill={color} />
        <circle cx="279" cy="53" r="1.2" fill={color} />
        <circle cx="68" cy="106" r="1" fill={color} />
        <circle cx="316" cy="101" r="1" fill={color} />
      </g>
    </svg>
  )
}
