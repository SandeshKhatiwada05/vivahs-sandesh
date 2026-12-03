import { useId } from 'react'
import { MarigoldFlower } from '../ornaments/MarigoldArt'

/**
 * A warm, storybook-style Nepali bride and groom.
 * The groom wears a daura-suruwal, coat and dhaka topi; the bride wears a
 * red bridal lehenga with a gold-bordered veil, potey and tilhari.
 */
export default function ChibiCouple({ width = 440, className = '', style }) {
  const uid = useId().replace(/:/g, '')
  const skin = '#E9B28D'
  const skinShade = '#D69571'
  const line = '#5C2929'

  return (
    <svg
      width={width}
      height={width * (380 / 460)}
      viewBox="0 0 460 380"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sari-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D2384B" />
          <stop offset="100%" stopColor="#A81F32" />
        </linearGradient>
        <linearGradient id={`veil-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E35663" />
          <stop offset="100%" stopColor="#C12C40" />
        </linearGradient>
        <linearGradient id={`coat-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A72C3B" />
          <stop offset="100%" stopColor="#7D1727" />
        </linearGradient>
      </defs>

      {/* ground shadow */}
      <ellipse cx="232" cy="361" rx="160" ry="12" fill="#7A5D3B" opacity="0.13" />

      {/* ---------------- Groom ---------------- */}
      <g>
        {/* legs / dhoti */}
        <path d="M119 270c-5 35-5 60 2 83h31l-1-76-2-17Z" fill="#EFE3C8" stroke={line} strokeWidth="1.2" />
        <path d="M187 260c5 34 5 59 0 83h-30l-3-77 4-18Z" fill="#F5EAD3" stroke={line} strokeWidth="1.2" />
        <path d="M121 352c-3 5-2 9 1 11h31c3-2 3-6-1-9Z" fill="#7A4A31" stroke={line} strokeWidth="1" />
        <path d="M157 353c-1 4 1 8 5 10h31c4-3 3-7-1-9Z" fill="#7A4A31" stroke={line} strokeWidth="1" />
        {/* coat tails */}
        <path
          d="M113 201c-8 31-10 57-3 75l37 4 37-4c7-18 5-44-3-75Z"
          fill={`url(#coat-${uid})`}
          stroke={line}
          strokeWidth="1.3"
        />
        {/* daura collar + cream panel */}
        <path d="M133 190c8 11 18 18 27 19 10-1 20-8 28-19l-5-8h-45Z" fill="#F5EAD3" stroke={line} strokeWidth="1.2" />
        <path d="M151 199v75M177 199v75" stroke="#D9BE88" strokeWidth="1" />
        <path d="M150 197c-10 7-16 18-20 33M178 197c10 7 16 18 20 33" stroke="#E7C87F" strokeWidth="2" />
        {/* gold buttons */}
        {[219, 237, 255, 272].map((y) => (
          <circle key={y} cx="164" cy={y} r="2.7" fill="#EBC66C" stroke="#A97928" strokeWidth="0.7" />
        ))}
        {/* sash */}
        <path d="M117 274c29 7 62 7 95 0l-1 10c-31 7-63 7-94 0Z" fill="#D9A441" opacity="0.9" />
        {/* arms */}
        <path d="M114 210c-13 17-19 37-17 55 1 8 11 10 14 2 6-18 13-34 21-46" fill={`url(#coat-${uid})`} stroke={line} strokeWidth="1.2" />
        <path d="M214 210c13 17 19 37 17 55-1 8-11 10-14 2-6-18-13-34-21-46" fill={`url(#coat-${uid})`} stroke={line} strokeWidth="1.2" />
        <ellipse cx="102" cy="266" rx="9" ry="10" fill={skin} stroke={line} strokeWidth="1" />
        <ellipse cx="226" cy="266" rx="9" ry="10" fill={skin} stroke={line} strokeWidth="1" />

        {/* neck + head */}
        <path d="M151 172v22h26v-22Z" fill={skinShade} />
        <circle cx="164" cy="134" r="57" fill={skin} stroke={line} strokeWidth="1.3" />
        <path d="M111 134c0 29 22 52 53 52s53-23 53-52" fill={skin} />
        {/* ears */}
        <ellipse cx="107" cy="138" rx="7" ry="11" fill={skin} stroke={line} strokeWidth="1" />
        <ellipse cx="221" cy="138" rx="7" ry="11" fill={skin} stroke={line} strokeWidth="1" />
        {/* hair */}
        <path d="M109 126c0-31 22-54 55-54 32 0 55 23 55 54-12-18-30-25-55-25-24 0-42 7-55 25Z" fill="#2A1B1A" />
        <path d="M113 125c9-12 25-18 51-18" stroke="#50332D" strokeWidth="2" strokeLinecap="round" />
        {/* dhaka topi */}
        <path
          d="M115 101c3-24 18-37 49-37 30 0 46 13 49 37l-8 17c-22-9-59-9-82 0Z"
          fill="#22241F"
          stroke={line}
          strokeWidth="1.2"
        />
        <path d="M115 101c24-8 73-8 98 0" stroke="#D44A46" strokeWidth="4" opacity="0.95" />
        <path d="M116 100c24 4 72 4 97 0" stroke="#D9A441" strokeWidth="1" />
        {[128, 143, 158, 175, 192, 207].map((x, index) => (
          <path
            key={x}
            d={`M${x} ${79 + (index % 2) * 4}l5 12-7 4-3-13Z`}
            fill={index % 2 ? '#C23A3B' : '#EBC66C'}
            opacity="0.9"
          />
        ))}
        <path d="M113 108c27-7 74-7 102 0" stroke={line} strokeWidth="1.2" />
        {/* tilak */}
        <path d="M158 91c0-4 3-7 6-9 3 2 6 5 6 9-2 2-4 2-6 4-2-2-4-2-6-4Z" fill="#D9A441" />
        {/* eyes + cheeks + smile */}
        <path d="M134 135c5-4 11-4 15 0" stroke={line} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M180 135c4-4 10-4 14 0" stroke={line} strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="128" cy="150" rx="10" ry="5" fill="#D97B72" opacity="0.3" />
        <ellipse cx="199" cy="150" rx="10" ry="5" fill="#D97B72" opacity="0.3" />
        <path d="M151 152c4 9 15 12 23 5" stroke={line} strokeWidth="2" strokeLinecap="round" />
        <path d="M139 118c7-4 14-5 20-2M174 116c6-3 13-2 19 2" stroke="#5A3A2E" strokeWidth="2" strokeLinecap="round" />
        {/* marigold garland */}
        {Array.from({ length: 11 }).map((_, index) => {
          const angle = Math.PI * (0.12 + (index / 10) * 0.76)
          const x = 164 - Math.cos(angle) * 58
          const y = 190 + Math.sin(angle) * 42
          return (
            <MarigoldFlower
              key={index}
              size={22}
              outer={index % 2 ? '#E59A2C' : '#D98524'}
              mid="#F4B63F"
              inner="#F8D472"
              core="#B8671A"
              x={x}
              y={y}
            />
          )
        })}
        <path d="M110 181c34 20 76 20 109 0" stroke="#8C5B24" strokeWidth="1" opacity="0.55" />
      </g>

      {/* ---------------- Bride ---------------- */}
      <g>
        {/* veil behind */}
        <path
          d="M266 117c11-38 34-58 66-56 31 2 49 27 50 66 1 28-3 65-8 97l-25 12-51-5-25-23c-8-30-11-62-7-91Z"
          fill={`url(#veil-${uid})`}
          stroke={line}
          strokeWidth="1.2"
        />
        <path
          d="M269 121c7-31 28-49 60-48 30 2 47 24 48 59"
          stroke="#EBC66C"
          strokeWidth="2.2"
          fill="none"
        />
        <path d="M279 110c9-25 28-39 53-40" stroke="#F6D98D" strokeWidth="0.9" strokeDasharray="3 5" />

        {/* lehenga skirt */}
        <path
          d="M275 254c-16 30-27 64-32 92 22 9 84 11 109 0-5-29-16-62-31-92Z"
          fill={`url(#sari-${uid})`}
          stroke={line}
          strokeWidth="1.3"
        />
        <path d="M247 340c20 8 76 10 103 1" stroke="#EBC66C" strokeWidth="3" />
        <path d="M252 331c20 7 73 9 98 1" stroke="#F6D98D" strokeWidth="0.9" strokeDasharray="3 4" />
        {[259, 276, 294, 312, 328].map((x, index) => (
          <path
            key={x}
            d={`M${x} ${268 + (index % 2) * 4}c4 22 5 42 3 63`}
            stroke="#E9B95E"
            strokeWidth="0.9"
            opacity="0.55"
          />
        ))}
        {/* blouse */}
        <path
          d="M277 190c8-9 17-13 28-13 12 0 21 4 29 13l7 54c-23 7-48 7-71 0Z"
          fill="#A81F32"
          stroke={line}
          strokeWidth="1.2"
        />
        <path d="M277 190c13 9 40 9 57 0" stroke="#EBC66C" strokeWidth="2" />
        <path d="M272 239c24 8 52 8 76 0" stroke="#EBC66C" strokeWidth="1.5" />
        {/* sari drape over shoulder */}
        <path
          d="M300 180c-19 14-30 38-33 66 8 4 17 5 26 4 0-22 8-43 23-59Z"
          fill="#C12C40"
          stroke={line}
          strokeWidth="1.1"
        />
        <path d="M269 236c13 1 23 6 29 15" stroke="#EBC66C" strokeWidth="1.1" />
        {/* arms and mehndi hands */}
        <path d="M274 205c-14 16-21 35-20 53 1 7 11 9 14 2 5-17 12-31 20-43" fill="#A81F32" stroke={line} strokeWidth="1.1" />
        <path d="M333 205c13 16 19 34 18 50-1 7-10 8-13 2-6-15-12-28-19-39" fill="#A81F32" stroke={line} strokeWidth="1.1" />
        <ellipse cx="254" cy="260" rx="9" ry="10" fill={skin} stroke={line} strokeWidth="1" />
        <ellipse cx="351" cy="257" rx="9" ry="10" fill={skin} stroke={line} strokeWidth="1" />
        {[0, 1, 2].map((index) => (
          <circle key={index} cx={250 + index * 3} cy={257 - index * 2} r="1.4" fill="#B45346" opacity="0.65" />
        ))}
        {[0, 1, 2].map((index) => (
          <circle key={index} cx={348 - index * 3} cy={254 - index * 2} r="1.4" fill="#B45346" opacity="0.65" />
        ))}
        {/* neck + head */}
        <path d="M295 170v23h24v-23Z" fill={skinShade} />
        <circle cx="307" cy="137" r="53" fill={skin} stroke={line} strokeWidth="1.3" />
        <ellipse cx="254" cy="140" rx="7" ry="11" fill={skin} stroke={line} strokeWidth="1" />
        <ellipse cx="360" cy="140" rx="7" ry="11" fill={skin} stroke={line} strokeWidth="1" />
        {/* hair */}
        <path d="M256 132c0-28 21-49 51-49 31 0 52 21 52 49-11-15-29-21-52-21-22 0-40 6-51 21Z" fill="#241716" />
        <path d="M258 130c8-14 24-20 49-20" stroke="#54352F" strokeWidth="2" strokeLinecap="round" />
        {/* veil front edge */}
        <path d="M254 131c5-33 25-50 53-50 29 0 49 18 54 50" stroke="#D84355" strokeWidth="7" />
        <path d="M254 131c5-33 25-50 53-50 29 0 49 18 54 50" stroke="#EBC66C" strokeWidth="1.4" />
        <path d="M262 125c8-22 24-34 45-34" stroke="#F6D98D" strokeWidth="0.8" strokeDasharray="2 5" />
        {/* maang tikka */}
        <path d="M306 86v24" stroke="#D9A441" strokeWidth="1.4" />
        <circle cx="306" cy="113" r="5" fill="#D9A441" stroke="#93661C" strokeWidth="0.8" />
        <circle cx="306" cy="113" r="2" fill="#C22A3A" />
        <path d="M304 86h4" stroke="#EBC66C" strokeWidth="2" />
        {/* bindi */}
        <circle cx="306" cy="112" r="2.4" fill="#A81F32" />
        {/* eyes */}
        <path d="M276 142c5-5 11-5 16 0" stroke={line} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M322 142c5-5 11-5 16 0" stroke={line} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M278 148c4 2 8 2 12 0M324 148c4 2 8 2 12 0" stroke="#3A1E1D" strokeWidth="0.8" strokeLinecap="round" />
        {/* blush + smile */}
        <ellipse cx="269" cy="155" rx="9" ry="4.6" fill="#D97B72" opacity="0.32" />
        <ellipse cx="344" cy="155" rx="9" ry="4.6" fill="#D97B72" opacity="0.32" />
        <path d="M298 156c4 7 12 8 18 2" stroke="#9E3A3D" strokeWidth="1.8" strokeLinecap="round" />
        {/* nose ring */}
        <circle cx="316" cy="152" r="4.4" stroke="#D9A441" strokeWidth="1.2" />
        {/* earrings */}
        <path d="M254 149v10M360 149v10" stroke="#D9A441" strokeWidth="1.3" />
        <circle cx="254" cy="163" r="4" fill="#D9A441" stroke="#93661C" strokeWidth="0.7" />
        <circle cx="360" cy="163" r="4" fill="#D9A441" stroke="#93661C" strokeWidth="0.7" />
        {/* potey + tilhari */}
        <path d="M282 181c16 13 34 13 50 0" stroke="#B32032" strokeWidth="3.5" fill="none" />
        {Array.from({ length: 7 }).map((_, index) => {
          const angle = Math.PI * (0.18 + (index / 6) * 0.64)
          return (
            <circle
              key={index}
              cx={307 - Math.cos(angle) * 25}
              cy={181 + Math.sin(angle) * 14}
              r="1.5"
              fill="#EBC66C"
            />
          )
        })}
        <path d="M303 194v28" stroke="#D9A441" strokeWidth="1.3" />
        <path d="M298 221h10l-5 12Z" fill="#D9A441" stroke="#93661C" strokeWidth="0.7" />
        {/* bangles */}
        <path d="M241 264c3 4 9 5 12 1M346 261c4 4 9 3 12 0" stroke="#C22A3A" strokeWidth="2.2" />
        {/* henna detail */}
        <path d="M249 265c2-4 6-5 9-2" stroke="#A94C40" strokeWidth="0.8" />
        {/* garland */}
        {Array.from({ length: 11 }).map((_, index) => {
          const angle = Math.PI * (0.12 + (index / 10) * 0.76)
          const x = 307 - Math.cos(angle) * 53
          const y = 193 + Math.sin(angle) * 39
          return (
            <MarigoldFlower
              key={index}
              size={21}
              outer={index % 2 ? '#E59A2C' : '#D98524'}
              mid="#F4B63F"
              inner="#F8D472"
              core="#B8671A"
              x={x}
              y={y}
            />
          )
        })}
      </g>

      {/* tiny floating marigolds & hearts */}
      <g opacity="0.9">
        <MarigoldFlower size={22} x={48} y={40} outer="#E59A2C" mid="#F4B63F" inner="#F8D472" core="#B8671A" />
        <MarigoldFlower size={16} x={400} y={62} outer="#D96D85" mid="#EE97A8" inner="#F8C4CD" core="#A94C63" />
        <path d="M77 95c0-5 7-7 10-3 3-4 10-2 10 3 0 6-10 11-10 11s-10-5-10-11Z" fill="#C95F6E" opacity="0.55" />
        <path d="M370 305c0-4 6-6 9-2 2-4 8-2 8 2 0 5-8 9-8 9s-9-4-9-9Z" fill="#C95F6E" opacity="0.4" />
      </g>
    </svg>
  )
}
