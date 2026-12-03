const INK = '#33201A'
const RED = '#A9362A'
const OCHRE = '#D9A441'
const INDIGO = '#23425F'
const GREEN = '#3C6E52'
const CREAM = '#F7E8C8'
const SKIN = '#E4B68B'

/**
 * Folk-art bride and groom in the Mithila idiom: confident double outlines,
 * flattened colour, large expressive eyes and pattern-filled textiles.
 */
export default function MithilaCouple({ width = 430, className = '', style }) {
  return (
    <svg
      width={width}
      height={width * (420 / 460)}
      viewBox="0 0 460 420"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* ground line + lotus */}
      <path d="M76 389c96-9 214-9 310 0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <g transform="translate(195 374)">
        <path d="M0 8C-10-2-9-16 0-26 9-16 10-2 0 8Z" fill={RED} stroke={INK} strokeWidth="1.8" />
        <path d="M-2 8c-14-8-20-20-17-33 11 7 18 19 17 33Z" fill={OCHRE} stroke={INK} strokeWidth="1.8" />
        <path d="M2 8c14-8 20-20 17-33C8-18 1-6 2 8Z" fill={OCHRE} stroke={INK} strokeWidth="1.8" />
        <path d="M-36 10h72" stroke={INK} strokeWidth="1.6" />
      </g>

      {/* ---------------- Groom ---------------- */}
      <g>
        {/* feet */}
        <path d="M114 374c-11 0-19 5-20 11h45c2-7-5-11-14-11Z" fill={CREAM} stroke={INK} strokeWidth="2.3" />
        <path d="M188 374c-9 0-16 4-17 11h42c1-7-6-11-14-11Z" fill={CREAM} stroke={INK} strokeWidth="2.3" />
        <path d="M112 383h30M187 383h29" stroke={RED} strokeWidth="1.5" />
        {/* suruwal legs */}
        <path d="M118 303c-4 25-6 49-4 73h36l2-64 4-19Z" fill={CREAM} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M184 300c5 26 7 51 5 76h-35l-1-63-5-20Z" fill={CREAM} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M116 333c10 4 20 5 30 2M184 336c-9 4-19 4-28 2" stroke={OCHRE} strokeWidth="1.4" />
        {/* daura */}
        <path d="M108 208c-8 26-12 62-9 98l44 7 45-7c4-39-1-75-10-98Z" fill={CREAM} stroke={INK} strokeWidth="2.7" strokeLinejoin="round" />
        <path d="M137 204c8 12 16 18 26 19 11-1 20-7 27-19l-8-10h-39Z" fill={OCHRE} stroke={INK} strokeWidth="2.2" />
        <path d="M144 209c-7 31-9 62-7 94M184 209c7 31 9 62 7 94" stroke={INK} strokeWidth="2.1" />
        <path d="M154 228c9 6 18 6 27 0M154 244c9 6 18 6 27 0M154 260c9 6 18 6 27 0" stroke={RED} strokeWidth="1.6" />
        {[241, 258, 275].map((y) => (
          <circle key={y} cx="168" cy={y} r="2.3" fill={RED} stroke={INK} strokeWidth="0.8" />
        ))}
        {/* coat panels with triangle motif */}
        <path d="M108 208c-13 20-19 47-18 77l6 26 31 4-1-35c0-28 4-51 12-70Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M220 208c13 20 19 47 18 77l-6 26-31 4 1-35c0-28-4-51-12-70Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        {[240, 269, 298].map((y) => (
          <g key={y}>
            <path d={`M112 ${y}l8-9 8 9-8 9Z`} fill={OCHRE} stroke={INK} strokeWidth="1.2" />
            <path d={`M211 ${y}l8-9 8 9-8 9Z`} fill={OCHRE} stroke={INK} strokeWidth="1.2" />
          </g>
        ))}
        {/* patuka */}
        <path d="M105 297c30 9 65 10 96 1l2 20c-31 8-66 7-97-2Z" fill={INDIGO} stroke={INK} strokeWidth="2.2" />
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <path key={index} d={`M${117 + index * 13} 301l4 6-4 6`} stroke={OCHRE} strokeWidth="1.2" fill="none" />
        ))}
        {/* arms with folded hands */}
        <path d="M106 220c-15 22-24 47-23 72 0 8 10 12 16 6 8-11 10-32 18-48" fill={RED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M224 220c15 22 23 47 22 72 0 8-10 12-16 6-8-11-10-32-18-48" fill={RED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M157 283c8-9 18-9 25 0 3 4 2 10-2 14-7 7-17 8-25 2-5-4-4-10 2-16Z" fill={SKIN} stroke={INK} strokeWidth="2" />
        <path d="M160 293c7 2 14 1 20-2M162 300c6 1 11 0 16-2" stroke={INK} strokeWidth="1.1" opacity="0.7" />
        {/* neck */}
        <path d="M149 178v30h29v-30Z" fill={SKIN} stroke={INK} strokeWidth="2" />
        {/* garland */}
        {Array.from({ length: 11 }).map((_, index) => {
          const angle = Math.PI * (0.1 + (index / 10) * 0.8)
          const x = 164 - Math.cos(angle) * 39
          const y = 200 + Math.sin(angle) * 25
          return (
            <g key={index}>
              <circle cx={x} cy={y} r="4.6" fill={index % 2 ? OCHRE : RED} stroke={INK} strokeWidth="1.1" />
              <circle cx={x} cy={y} r="1.3" fill={CREAM} opacity="0.7" />
            </g>
          )
        })}
        {/* face */}
        <ellipse cx="164" cy="146" rx="38" ry="43" fill={SKIN} stroke={INK} strokeWidth="2.8" />
        <path d="M128 141c-9 1-11 12-3 16 4 2 7-1 7-5" fill={SKIN} stroke={INK} strokeWidth="2" />
        <path d="M199 141c9 1 11 12 3 16-4 2-7-1-7-5" fill={SKIN} stroke={INK} strokeWidth="2" />
        {/* hair + dhaka topi */}
        <path d="M127 133c1-27 18-43 38-43s37 16 38 43c-11-9-23-13-38-13s-27 4-38 13Z" fill={INK} />
        <path d="M131 113c4-21 17-32 35-32 19 0 32 11 37 32l-8 17c-18-7-40-7-59 0Z" fill={INDIGO} stroke={INK} strokeWidth="2.2" />
        <path d="M134 113c18-6 50-6 68 0" stroke={RED} strokeWidth="3" />
        {[143, 158, 173, 188].map((x, index) => (
          <path key={x} d={`M${x} ${94 + (index % 2) * 3}l4 11-6 3-2-12Z`} fill={index % 2 ? OCHRE : RED} stroke={INK} strokeWidth="0.8" />
        ))}
        <path d="M131 120c17-5 50-5 67 0" stroke={INK} strokeWidth="1.8" />
        {/* tilak */}
        <path d="M156 103c2-4 5-7 8-9 3 2 6 5 8 9-3 2-5 2-8 4-3-2-5-2-8-4Z" fill={RED} stroke={INK} strokeWidth="1.2" />
        {/* big folk eyes */}
        <ellipse cx="148" cy="143" rx="7.5" ry="6" fill={CREAM} stroke={INK} strokeWidth="2" />
        <ellipse cx="181" cy="143" rx="7.5" ry="6" fill={CREAM} stroke={INK} strokeWidth="2" />
        <circle cx="150" cy="144" r="2.6" fill={INK} />
        <circle cx="179" cy="144" r="2.6" fill={INK} />
        <path d="M139 132c5-3 11-3 15 0M174 132c5-3 10-3 14 0" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
        {/* nose + moustache + lips */}
        <path d="M163 145l-5 14 7 1" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" fill="none" />
        <path d="M151 165c8-3 18-3 26 0-8 5-18 5-26 0Z" fill={INK} opacity="0.85" />
        <path d="M158 174c4 3 9 3 13 0" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      </g>

      {/* ---------------- Bride ---------------- */}
      <g>
        {/* feet */}
        <path d="M276 374c-10 0-18 5-19 11h44c2-7-6-11-14-11Z" fill={SKIN} stroke={INK} strokeWidth="2.3" />
        <path d="M352 374c-9 0-16 4-17 11h42c1-7-6-11-14-11Z" fill={SKIN} stroke={INK} strokeWidth="2.3" />
        <path d="M274 383h29M351 383h28" stroke={RED} strokeWidth="1.5" />
        {/* sari skirt */}
        <path d="M274 300c-21 25-35 51-40 79l67 8 65-8c-5-31-18-56-39-79Z" fill={RED} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M239 371c44 9 90 9 128 0" stroke={OCHRE} strokeWidth="3" />
        <path d="M241 380c43 8 87 8 125 0" stroke={INK} strokeWidth="1.5" />
        {[255, 277, 300, 323, 346].map((x, index) => (
          <path key={x} d={`M${x} ${320 + (index % 2) * 5}c-3 17-2 33 2 47`} stroke={OCHRE} strokeWidth="1.3" opacity="0.85" fill="none" />
        ))}
        {[266, 289, 312, 335].map((x, index) => (
          <g key={x} transform={`translate(${x} ${342 + (index % 2) * 8})`}>
            <path d="M-8 0c4-5 12-5 16 0-4 5-12 5-16 0Z" fill={OCHRE} stroke={INK} strokeWidth="1" />
            <circle cx="-1" cy="0" r="1.2" fill={INK} />
          </g>
        ))}
        {/* blouse */}
        <path d="M286 206c11-14 23-20 38-20 16 0 28 6 39 20l7 64c-30 9-61 9-91-1Z" fill={INDIGO} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M286 206c22 9 51 9 77 0" stroke={OCHRE} strokeWidth="2.8" />
        <path d="M281 264c29 8 59 8 86 0" stroke={OCHRE} strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((index) => (
          <path key={index} d={`M${296 + index * 13} 223l5 7-5 7-5-7Z`} fill={OCHRE} opacity="0.9" />
        ))}
        {/* sari pallu */}
        <path d="M317 189c-29 20-45 52-47 95 11 8 24 11 38 8-2-38 11-72 34-96Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M274 279c15 2 27 8 35 18" stroke={OCHRE} strokeWidth="1.8" />
        <path d="M319 198c-12 24-18 55-17 88" stroke={OCHRE} strokeWidth="1.4" strokeDasharray="4 5" />
        {/* arms folded */}
        <path d="M281 225c-15 21-23 47-22 70 0 7 9 11 15 5 8-10 9-28 16-44" fill={INDIGO} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M371 225c15 21 23 47 22 70 0 7-9 11-15 5-8-10-9-28-16-44" fill={INDIGO} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M312 286c8-9 18-9 25 0 3 4 2 10-2 14-7 7-17 8-25 2-5-4-4-10 2-16Z" fill={SKIN} stroke={INK} strokeWidth="2" />
        <path d="M315 296c7 2 14 1 20-2M316 303c6 1 12 0 17-2" stroke={INK} strokeWidth="1.1" opacity="0.7" />
        <path d="M304 310c6-3 12-4 18-2M303 318c6-2 12-2 17 0" stroke={RED} strokeWidth="1" opacity="0.7" />
        {/* neck */}
        <path d="M312 180v28h28v-28Z" fill={SKIN} stroke={INK} strokeWidth="2" />
        {/* veil behind */}
        <path d="M274 146c4-39 29-64 55-64 31 0 55 25 58 66l-7 61-23 14-52-4-24-21c-11-18-13-34-7-52Z" fill={RED} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M283 144c5-31 23-50 46-51 25-1 44 18 49 50" stroke={OCHRE} strokeWidth="3" fill="none" />
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <path
            key={index}
            d={`M${292 + index * 13} ${120 - (index % 2) * 8}c4 12 3 20-1 27`}
            stroke={OCHRE}
            strokeWidth="1.2"
            fill="none"
            opacity="0.75"
          />
        ))}
        {/* veil front border */}
        <path d="M279 146c5-34 25-55 50-55 27 0 46 21 52 55" stroke={RED} strokeWidth="8" fill="none" />
        <path d="M279 146c5-34 25-55 50-55 27 0 46 21 52 55" stroke={OCHRE} strokeWidth="2.2" fill="none" />
        {/* face */}
        <ellipse cx="330" cy="149" rx="36" ry="41" fill={SKIN} stroke={INK} strokeWidth="2.8" />
        <path d="M296 145c-8 1-10 11-3 15 4 2 7-1 7-5" fill={SKIN} stroke={INK} strokeWidth="2" />
        <path d="M362 145c8 1 10 11 3 15-4 2-7-1-7-5" fill={SKIN} stroke={INK} strokeWidth="2" />
        <path d="M294 144c1-27 17-43 36-43 20 0 36 16 37 43-10-9-22-13-37-13-14 0-26 4-36 13Z" fill={INK} />
        {/* maang tikka */}
        <path d="M330 97v22" stroke={INK} strokeWidth="2" />
        <path d="M326 112l4-5 4 5-4 6Z" fill={OCHRE} stroke={INK} strokeWidth="1.4" />
        <circle cx="330" cy="121" r="2.2" fill={RED} />
        {/* big eyes */}
        <ellipse cx="315" cy="148" rx="7.5" ry="6" fill={CREAM} stroke={INK} strokeWidth="2" />
        <ellipse cx="347" cy="148" rx="7.5" ry="6" fill={CREAM} stroke={INK} strokeWidth="2" />
        <circle cx="317" cy="149" r="2.6" fill={INK} />
        <circle cx="345" cy="149" r="2.6" fill={INK} />
        <path d="M306 137c5-3 10-3 14 0M339 137c5-3 10-3 14 0" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
        {/* nose ring + lips */}
        <path d="M329 149l-4 14 6 1" stroke={INK} strokeWidth="1.7" fill="none" strokeLinejoin="round" />
        <circle cx="337" cy="160" r="3.6" stroke={OCHRE} strokeWidth="1.6" />
        <path d="M323 172c4 3 9 3 13-1" stroke={RED} strokeWidth="2" strokeLinecap="round" />
        {/* earrings */}
        <path d="M293 157v9M365 157v9" stroke={OCHRE} strokeWidth="1.8" />
        <path d="M289 168l4-4 4 4-4 7Z" fill={OCHRE} stroke={INK} strokeWidth="1.2" />
        <path d="M361 168l4-4 4 4-4 7Z" fill={OCHRE} stroke={INK} strokeWidth="1.2" />
        {/* necklaces */}
        <path d="M304 194c14 11 36 11 51 0" stroke={INK} strokeWidth="2.4" fill="none" />
        {Array.from({ length: 8 }).map((_, index) => {
          const angle = Math.PI * (0.15 + (index / 7) * 0.7)
          return <circle key={index} cx={330 - Math.cos(angle) * 26} cy={194 + Math.sin(angle) * 13} r="1.4" fill={RED} />
        })}
        <path d="M327 203v21" stroke={OCHRE} strokeWidth="1.5" />
        <path d="M322 222h10l-5 10Z" fill={OCHRE} stroke={INK} strokeWidth="1.2" />
        {/* garland */}
        {Array.from({ length: 11 }).map((_, index) => {
          const angle = Math.PI * (0.1 + (index / 10) * 0.8)
          const x = 330 - Math.cos(angle) * 37
          const y = 206 + Math.sin(angle) * 24
          return (
            <g key={index}>
              <circle cx={x} cy={y} r="4.4" fill={index % 2 ? OCHRE : RED} stroke={INK} strokeWidth="1.1" />
              <circle cx={x} cy={y} r="1.2" fill={CREAM} opacity="0.7" />
            </g>
          )
        })}
      </g>

      {/* betel leaf / blessing mark between them */}
      <g transform="translate(220 100)" opacity="0.85">
        <path d="M0 0c14-8 25-6 33 4-9 11-21 13-33 5Z" fill={GREEN} stroke={INK} strokeWidth="1.6" />
        <path d="M2 4c10-1 19 1 27 5" stroke={CREAM} strokeWidth="1" opacity="0.7" />
      </g>
    </svg>
  )
}
