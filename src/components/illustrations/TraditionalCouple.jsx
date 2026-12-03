import { useId } from 'react'

/**
 * Stylised full-length Nepali bride and groom.
 *
 * Groom: daura-suruwal, patuka, dhaka topi and ceremonial coat.
 * Bride: red bridal sari, gold-bordered veil, potey, tilhari, nath and mehndi.
 *
 * `theme="dark"` swaps the illustration outlines to gold so the artwork reads
 * clearly on maroon and midnight grounds.
 */
export default function TraditionalCouple({ width = 430, theme = 'light', className = '', style }) {
  const uid = useId().replace(/:/g, '')
  const dark = theme === 'dark'
  const line = dark ? '#E1BE7C' : '#5A2C2A'
  const gold = dark ? '#E7C781' : '#C69A47'
  const goldDeep = dark ? '#B78D43' : '#9A712C'
  const skin = '#D9A17C'
  const skinShade = '#BE8462'
  const hair = dark ? '#1B1113' : '#2A1A18'
  const coat = dark ? '#521822' : '#78202E'
  const daura = dark ? '#E8D7B4' : '#F1E4C9'
  const sari = dark ? '#9E1F30' : '#B22638'
  const sariDeep = dark ? '#7C1424' : '#8E1B2C'
  const veil = dark ? '#B62C3D' : '#C63345'

  return (
    <svg
      width={width}
      height={width * (580 / 470)}
      viewBox="0 0 470 580"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sari-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={veil} />
          <stop offset="52%" stopColor={sari} />
          <stop offset="100%" stopColor={sariDeep} />
        </linearGradient>
        <linearGradient id={`veil-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={veil} stopOpacity="0.95" />
          <stop offset="100%" stopColor={sariDeep} stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`coat-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={coat} />
          <stop offset="100%" stopColor={dark ? '#2F0D14' : '#52121D'} />
        </linearGradient>
      </defs>

      {/* framing halo */}
      {dark ? (
        <g opacity="0.45">
          <ellipse cx="235" cy="280" rx="196" ry="232" stroke={gold} strokeWidth="0.9" />
          <ellipse cx="235" cy="280" rx="207" ry="242" stroke={gold} strokeWidth="0.5" strokeDasharray="2 6" />
        </g>
      ) : null}

      <ellipse cx="237" cy="552" rx="150" ry="12" fill={dark ? '#160609' : '#8D6B45'} opacity="0.28" />

      {/* ---------------- Groom ---------------- */}
      <g>
        {/* legs / suruwal */}
        <path d="M135 352c-9 58-10 112-4 169h40l3-119 5-50Z" fill={daura} stroke={line} strokeWidth="1.4" />
        <path d="M188 352c8 58 9 112 3 169h-42l4-117-2-52Z" fill={daura} stroke={line} strokeWidth="1.4" />
        <path d="M133 398c12 6 25 8 38 5M202 400c-12 7-25 8-38 4" stroke={dark ? '#B99A67' : '#CCB287'} strokeWidth="1" />
        <path d="M138 470c-2 9-1 18 3 27l-26 34c-4 5-1 12 5 13 17 4 35 3 51-3l-5-71Z" fill={dark ? '#4A241A' : '#6D3E2A'} stroke={line} strokeWidth="1.3" />
        <path d="M188 470c3 10 2 19-2 27l27 33c4 5 1 12-5 14-17 4-34 2-49-4l4-70Z" fill={dark ? '#4A241A' : '#6D3E2A'} stroke={line} strokeWidth="1.3" />
        <path d="M117 535c17 4 34 3 50-3M197 535c-16 4-33 2-48-4" stroke={goldDeep} strokeWidth="1.2" />

        {/* coat */}
        <path
          d="M128 221c-10 27-16 62-16 103l2 48c23 10 56 12 88 3l3-51c0-41-5-76-15-103Z"
          fill={`url(#coat-${uid})`}
          stroke={line}
          strokeWidth="1.5"
        />
        {/* daura front panel */}
        <path d="M156 214c8 12 16 18 26 19 10-1 19-7 26-19l-7-9h-38Z" fill={daura} stroke={line} strokeWidth="1.3" />
        <path d="M164 224c-4 42-6 90-4 143M202 224c4 42 6 90 4 143" stroke={goldDeep} strokeWidth="1.3" opacity="0.9" />
        <path d="M148 214c-9 21-14 47-16 73M218 214c9 21 14 47 16 73" stroke={gold} strokeWidth="1.1" opacity="0.8" />
        <path d="M130 294c22 8 43 10 64 6 13-2 25-7 37-13" stroke={gold} strokeWidth="2" />
        {/* patuka sash */}
        <path d="M117 329c29 10 63 12 94 3l2 19c-31 9-65 7-96-3Z" fill={gold} opacity={dark ? 0.82 : 0.9} />
        <path d="M117 329c29 10 63 12 94 3" stroke={goldDeep} strokeWidth="1" />
        <path d="M112 348c30 3 61 1 91-6l21 60c-28 1-51-4-68-15Z" fill={sari} opacity="0.9" stroke={line} strokeWidth="0.9" />
        {[1, 2, 3, 4, 5].map((n) => (
          <path key={n} d={`M${124 + n * 6} ${356 + n * 5}c4 8 7 16 8 25`} stroke={gold} strokeWidth="1" opacity="0.65" />
        ))}
        {/* buttons */}
        {[250, 270, 290, 310].map((y) => (
          <circle key={y} cx="181" cy={y} r="2.6" fill={gold} stroke={goldDeep} strokeWidth="0.7" />
        ))}
        {/* arms */}
        <path d="M128 231c-13 17-23 41-27 68-2 12 2 22 9 25 8 4 13-2 14-11 3-25 10-47 20-64" fill={`url(#coat-${uid})`} stroke={line} strokeWidth="1.3" />
        <path d="M224 231c13 18 20 40 22 64 1 11 10 15 17 10 6-4 8-14 5-27-5-25-13-44-25-60" fill={`url(#coat-${uid})`} stroke={line} strokeWidth="1.3" />
        <path d="M112 317c-2 8-1 13 4 16 5 2 9-1 10-8l2-12" fill={skin} stroke={line} strokeWidth="1.1" />
        <path d="M264 313c1 8 5 12 10 10 5-2 7-8 4-16l-2-6" fill={skin} stroke={line} strokeWidth="1.1" />
        {/* neck + head */}
        <path d="M164 185v31h34v-31Z" fill={skinShade} />
        <ellipse cx="181" cy="146" rx="43" ry="47" fill={skin} stroke={line} strokeWidth="1.4" />
        <path d="M171 162c-2 13 0 27 8 33 4 3 9 3 13-1 6-7 7-20 4-33" fill={skin} />
        <path d="M140 145c0-26 18-45 41-45 24 0 42 19 42 45-11-13-24-19-42-19s-31 6-41 19Z" fill={hair} />
        {/* dhaka topi */}
        <path
          d="M145 117c3-23 16-36 37-36 22 0 35 13 38 36l-7 16c-19-7-44-7-62 0Z"
          fill={dark ? '#191B18' : '#242720'}
          stroke={line}
          strokeWidth="1.3"
        />
        <path d="M145 117c19-7 55-7 75 0" stroke={dark ? '#E7C781' : '#C23A3B'} strokeWidth="3.4" />
        <path d="M145 117c19 4 55 4 75 0" stroke={gold} strokeWidth="0.9" />
        {[153, 167, 181, 195, 209].map((x, index) => (
          <path
            key={x}
            d={`M${x} ${96 + (index % 2) * 4}l4 11-6 3-2-12Z`}
            fill={index % 2 ? (dark ? '#E7C781' : '#C23A3B') : gold}
            opacity="0.9"
          />
        ))}
        <path d="M143 124c20-6 56-6 78 0" stroke={line} strokeWidth="1.2" />
        {/* face */}
        <path d="M160 105c1-3 4-5 6-6 2 1 5 3 6 6-2 2-4 2-6 3-2-1-4-1-6-3Z" fill={gold} />
        <path d="M156 145c5-4 11-4 15 0" stroke={line} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M195 145c4-4 10-4 14 0" stroke={line} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M177 151c-1 5 0 9 4 10" stroke={line} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M170 169c6 5 14 5 20-1" stroke={line} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M168 132c4-2 8-2 11 0M190 132c3-2 7-2 10 0" stroke={hair} strokeWidth="1.3" strokeLinecap="round" />
        {/* ear */}
        <path d="M139 146c-6 0-7 9-1 12 3 1 5-1 5-4" fill={skin} stroke={line} strokeWidth="1" />
        {/* garland */}
        {Array.from({ length: 13 }).map((_, index) => {
          const angle = Math.PI * (0.06 + (index / 12) * 0.88)
          const x = 181 - Math.cos(angle) * 45
          const y = 205 + Math.sin(angle) * 37
          return (
            <g key={index}>
              <circle cx={x} cy={y} r="5.4" fill={index % 2 ? '#F3E2BC' : '#E9C36D'} stroke={goldDeep} strokeWidth="0.6" />
              <circle cx={x} cy={y} r="2" fill={index % 2 ? '#E9C36D' : '#C98A2F'} opacity="0.8" />
            </g>
          )
        })}
        {/* joined hands centre */}
        <path d="M253 313c8 4 11 11 7 18-3 5-10 6-15 2" fill={skin} stroke={line} strokeWidth="1.1" />
        <path d="M248 318c3-1 5 1 5 4" stroke={line} strokeWidth="0.9" />
      </g>

      {/* ---------------- Bride ---------------- */}
      <g>
        {/* veil behind */}
        <path
          d="M275 140c11-40 34-62 65-62 32 0 56 25 62 66 4 29 1 56-7 80l-30 13-55-7-30-22c-12-23-13-45-5-68Z"
          fill={`url(#veil-${uid})`}
          stroke={line}
          strokeWidth="1.3"
          opacity="0.97"
        />
        <path d="M281 147c7-33 28-53 58-54 31-1 52 20 59 55" stroke={gold} strokeWidth="2.4" />
        <path d="M287 137c10-25 27-39 50-42" stroke={gold} strokeWidth="0.8" strokeDasharray="3 5" opacity="0.9" />

        {/* sari skirt */}
        <path
          d="M300 337c-20 35-35 79-42 187 30 11 96 12 126-1-7-107-23-151-44-186Z"
          fill={`url(#sari-${uid})`}
          stroke={line}
          strokeWidth="1.4"
        />
        <path d="M259 512c29 10 91 11 121-1" stroke={gold} strokeWidth="3.2" />
        <path d="M263 501c27 8 85 9 113 0" stroke={gold} strokeWidth="0.8" strokeDasharray="3 4" />
        {[277, 291, 306, 321, 336, 351].map((x, index) => (
          <path
            key={x}
            d={`M${x} ${354 + (index % 2) * 6}c5 42 6 85 2 128`}
            stroke={gold}
            strokeWidth="0.8"
            opacity="0.45"
          />
        ))}
        <path d="M267 517c15-12 28-19 41-22M373 515c-14-11-27-18-40-21" stroke={gold} strokeWidth="1.5" />
        <path d="M251 538c12-6 23-4 29 5l-26 5Z" fill={skin} stroke={line} strokeWidth="1" />
        <path d="M389 538c-12-6-23-3-28 6l26 4Z" fill={skin} stroke={line} strokeWidth="1" />
        <path d="M248 546c8 3 18 4 28 1M391 546c-9 3-19 3-28 0" stroke="#A02C3A" strokeWidth="2" />

        {/* blouse */}
        <path d="M302 208c10-13 22-19 37-19 15 0 28 6 38 19l8 75c-30 10-60 10-90 1Z" fill={sariDeep} stroke={line} strokeWidth="1.2" />
        <path d="M302 208c20 10 55 10 75 0" stroke={gold} strokeWidth="2" />
        <path d="M296 272c27 9 58 9 84 0" stroke={gold} strokeWidth="1.4" />
        {/* sari pallu */}
        <path
          d="M333 188c-28 19-43 51-46 97 9 6 21 8 33 6-2-37 10-70 34-94Z"
          fill={`url(#sari-${uid})`}
          stroke={line}
          strokeWidth="1.2"
        />
        <path d="M288 284c12 1 23 6 31 15" stroke={gold} strokeWidth="1.1" />
        <path d="M331 198c-12 24-18 51-17 81" stroke={gold} strokeWidth="0.9" opacity="0.55" />
        {/* arms */}
        <path d="M298 228c-15 20-24 47-24 75 0 10 10 15 17 8 7-8 8-23 12-38 3-12 7-22 13-31" fill={sariDeep} stroke={line} strokeWidth="1.2" />
        <path d="M379 228c12 20 17 45 15 73-1 9-10 12-16 6-5-7-4-20-7-34-2-12-6-21-11-30" fill={sariDeep} stroke={line} strokeWidth="1.2" />
        <path d="M274 311c2 11 8 16 14 12 5-4 6-12 3-21" fill={skin} stroke={line} strokeWidth="1.1" />
        <path d="M378 309c-1 9-5 14-10 13-6-2-8-9-6-18" fill={skin} stroke={line} strokeWidth="1.1" />
        {/* bangles */}
        <path d="M273 316c4 3 8 4 12 2M369 317c-4 3-8 4-11 1" stroke={gold} strokeWidth="2.1" />
        {/* mehndi */}
        <circle cx="282" cy="318" r="1.4" fill="#A6624A" />
        <circle cx="286" cy="322" r="1.4" fill="#A6624A" />
        <circle cx="361" cy="321" r="1.4" fill="#A6624A" />
        {/* neck + head */}
        <path d="M322 185v28h30v-28Z" fill={skinShade} />
        <ellipse cx="337" cy="149" rx="39" ry="45" fill={skin} stroke={line} strokeWidth="1.4" />
        <path d="M328 164c-1 12 1 25 8 31 5 3 10 2 14-2 5-7 6-19 3-31" fill={skin} />
        <path d="M298 148c0-24 17-42 39-42s40 18 40 42c-10-12-23-18-40-18s-29 6-39 18Z" fill={hair} />
        {/* veil front frame */}
        <path d="M295 146c4-35 22-54 43-54 22 0 39 20 43 54" stroke={veil} strokeWidth="9" fill="none" />
        <path d="M295 146c4-35 22-54 43-54 22 0 39 20 43 54" stroke={gold} strokeWidth="1.4" fill="none" />
        <path d="M302 139c8-25 21-37 37-37" stroke={gold} strokeWidth="0.8" strokeDasharray="2 5" />
        {/* jewellery */}
        <path d="M336 96v23" stroke={gold} strokeWidth="1.4" />
        <circle cx="336" cy="123" r="4.6" fill={gold} stroke={goldDeep} strokeWidth="0.8" />
        <circle cx="336" cy="123" r="1.8" fill={sari} />
        <path d="M334 96h4" stroke={gold} strokeWidth="2" />
        <circle cx="336" cy="121" r="1.8" fill="#9C1C2C" />
        {/* eyes + face */}
        <path d="M309 150c5-4 10-4 14 0" stroke={line} strokeWidth="2.1" strokeLinecap="round" />
        <path d="M347 150c4-4 9-4 13 0" stroke={line} strokeWidth="2.1" strokeLinecap="round" />
        <path d="M311 155c4 2 8 2 11 1M350 156c4 1 7 0 10-1" stroke={hair} strokeWidth="0.8" opacity="0.8" />
        <path d="M332 155c-1 4 0 8 3 9" stroke={line} strokeWidth="1.1" strokeLinecap="round" />
        <path d="M325 171c5 4 11 4 16-1" stroke="#9A2C38" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M318 136c4-2 8-2 11 0M344 136c3-2 7-2 10 0" stroke={hair} strokeWidth="1.2" strokeLinecap="round" />
        {/* nath + earrings */}
        <circle cx="345" cy="159" r="4.4" stroke={gold} strokeWidth="1.1" />
        <path d="M296 158v10M377 158v10" stroke={gold} strokeWidth="1.2" />
        <circle cx="296" cy="172" r="3.6" fill={gold} stroke={goldDeep} strokeWidth="0.7" />
        <circle cx="377" cy="172" r="3.6" fill={gold} stroke={goldDeep} strokeWidth="0.7" />
        {/* potey + tilhari */}
        <path d="M312 194c16 11 34 11 50 0" stroke="#A11F30" strokeWidth="3.2" fill="none" />
        {Array.from({ length: 8 }).map((_, index) => {
          const angle = Math.PI * (0.16 + (index / 7) * 0.68)
          return (
            <circle key={index} cx={337 - Math.cos(angle) * 25} cy={194 + Math.sin(angle) * 14} r="1.4" fill={gold} />
          )
        })}
        <path d="M333 206v31" stroke={gold} strokeWidth="1.2" />
        <path d="M328 235h10l-5 14Z" fill={gold} stroke={goldDeep} strokeWidth="0.7" />
        {/* garland */}
        {Array.from({ length: 13 }).map((_, index) => {
          const angle = Math.PI * (0.06 + (index / 12) * 0.88)
          const x = 337 - Math.cos(angle) * 42
          const y = 211 + Math.sin(angle) * 36
          return (
            <g key={index}>
              <circle cx={x} cy={y} r="5.2" fill={index % 2 ? '#F3E2BC' : '#E9C36D'} stroke={goldDeep} strokeWidth="0.6" />
              <circle cx={x} cy={y} r="1.9" fill={index % 2 ? '#E9C36D' : '#C98A2F'} opacity="0.8" />
            </g>
          )
        })}
      </g>

      {/* shared lotus at their feet */}
      <g opacity={dark ? 0.55 : 0.45}>
        <path d="M235 552c-13-7-18-17-14-27 10 3 16 9 18 18M235 552c13-7 18-17 14-27-10 3-16 9-18 18" stroke={gold} strokeWidth="1" fill="none" />
        <path d="M223 555c8-3 16-3 24 0" stroke={gold} strokeWidth="0.9" />
      </g>
    </svg>
  )
}
