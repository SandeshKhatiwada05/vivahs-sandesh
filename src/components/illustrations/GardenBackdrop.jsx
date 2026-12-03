import { useId } from 'react'
import { Rose } from '../ornaments/RoyalArt'

const ARCH_LEAVES = [
  [140, 530, -62], [158, 478, -40], [186, 430, -26], [225, 392, -14], [270, 365, -4],
  [318, 348, 8], [368, 338, 16], [420, 333, 20], [472, 330, 14], [525, 329, 6],
  [578, 330, -4], [630, 334, -14], [680, 342, -22], [728, 356, -30], [770, 376, -38],
  [806, 404, -48], [835, 438, -56], [858, 478, -62], [876, 522, -70], [890, 568, -76],
  [910, 620, -80], [924, 674, -84], [932, 730, -88], [936, 788, -92],
]

const POST_LEAVES = [
  [124, 640, 18], [112, 692, 30], [138, 744, 10], [120, 796, 26], [141, 848, 4],
  [116, 900, 32], [133, 952, 12], [912, 646, -18], [930, 698, -30], [906, 750, -10],
  [926, 802, -26], [903, 854, -4], [932, 906, -32], [914, 958, -12],
]

function LeafMark({ x, y, rotate = 0, scale = 1, color = '#6F8B58' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0C9-10 25-12 41-5 30 8 14 11 0 0Z" fill={color} stroke="#415A35" strokeWidth="0.7" />
      <path d="M3 0c12-3 24-4 34-5" stroke="#A7B98C" strokeWidth="0.8" opacity="0.55" />
    </g>
  )
}

/** The entire illustrated garden: sky, arbour, roses, mandap drape and fence. */
export default function GardenBackdrop() {
  const uid = useId().replace(/:/g, '')
  return (
    <svg
      width="1080"
      height="1350"
      viewBox="0 0 1080 1350"
      fill="none"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0 }}
    >
      <defs>
        <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B9E2EE" />
          <stop offset="44%" stopColor="#D5EDF4" />
          <stop offset="100%" stopColor="#EDF8FA" />
        </linearGradient>
        <linearGradient id={`wood-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8A5938" />
          <stop offset="35%" stopColor="#AE7A52" />
          <stop offset="65%" stopColor="#9A6743" />
          <stop offset="100%" stopColor="#7E4E30" />
        </linearGradient>
        <linearGradient id={`fence-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="100%" stopColor="#EDE4D6" />
        </linearGradient>
        <radialGradient id={`sun-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFFDF0" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1080" height="1350" fill={`url(#sky-${uid})`} />
      <circle cx="880" cy="160" r="250" fill={`url(#sun-${uid})`} />

      {/* clouds */}
      <g fill="#FFFFFF" opacity="0.62">
        <path d="M46 182c18-28 50-33 74-12 13-26 52-27 66-4 25-8 47 7 50 28H38c1-6 4-10 8-12Z" />
        <path d="M786 268c14-22 42-26 62-10 12-20 43-20 55-2 20-7 38 5 41 23H777c2-5 5-9 9-11Z" opacity="0.72" />
        <path d="M268 88c10-16 30-19 45-7 9-15 31-15 40-1 15-5 28 4 30 17H261c2-4 4-6 7-9Z" opacity="0.5" />
      </g>

      {/* rolling garden hills */}
      <path d="M0 1030c140-70 257-79 382-40 116 36 207 45 326 10 138-41 254-31 372 33v317H0Z" fill="#C8DEB6" opacity="0.72" />
      <path d="M0 1090c147-42 269-35 380 3 135 46 240 34 373-6 126-38 227-28 327 19v244H0Z" fill="#AFCB9B" opacity="0.68" />

      {/* distant trees */}
      <g opacity="0.5">
        {[74, 132, 970, 1018].map((x, index) => (
          <g key={x} transform={`translate(${x} ${940 + (index % 2) * 18})`}>
            <path d="M0 90V24" stroke="#6F8A5B" strokeWidth="5" />
            <circle cx="0" cy="-2" r={34 + (index % 2) * 10} fill="#8EAA78" />
            <circle cx="-25" cy="18" r="24" fill="#9CB788" />
            <circle cx="24" cy="16" r="27" fill="#82A06B" />
          </g>
        ))}
      </g>

      {/* ---------------- wooden arbour ---------------- */}
      <g>
        {/* posts */}
        <rect x="112" y="536" width="76" height="540" rx="5" fill={`url(#wood-${uid})`} stroke="#5C3822" strokeWidth="2" />
        <rect x="892" y="536" width="76" height="540" rx="5" fill={`url(#wood-${uid})`} stroke="#5C3822" strokeWidth="2" />
        <rect x="96" y="1044" width="108" height="38" rx="3" fill="#6E442B" stroke="#53331F" strokeWidth="2" />
        <rect x="876" y="1044" width="108" height="38" rx="3" fill="#6E442B" stroke="#53331F" strokeWidth="2" />
        <path d="M126 552v506M140 552v506M156 552v506M172 552v506M906 552v506M922 552v506M938 552v506M954 552v506" stroke="#6F4328" strokeWidth="1" opacity="0.55" />
        <path d="M182 640c-20-10-38-6-48 10M898 700c18-8 35-4 44 10M188 850c-20-7-37-1-44 14M892 910c17-5 33 1 39 14" stroke="#5D3922" strokeWidth="1" opacity="0.5" />
        <circle cx="150" cy="608" r="3" fill="#4C2E1B" opacity="0.55" />
        <circle cx="150" cy="882" r="2.4" fill="#4C2E1B" opacity="0.5" />
        <circle cx="930" cy="784" r="2.6" fill="#4C2E1B" opacity="0.5" />
        {/* arch beams */}
        <path
          d="M112 558C112 354 300 288 540 288s428 66 428 270l-54 18c0-164-158-226-374-226S166 412 166 576Z"
          fill={`url(#wood-${uid})`}
          stroke="#5C3822"
          strokeWidth="2"
        />
        <path d="M112 558C112 354 300 288 540 288s428 66 428 270" stroke="#C09265" strokeWidth="1.4" opacity="0.6" />
        <path d="M166 576C166 412 330 350 540 350s374 62 374 226" stroke="#6C4128" strokeWidth="2" opacity="0.8" />
        <path d="M206 418c68-46 182-64 334-64 151 0 266 18 334 64" stroke="#5B3720" strokeWidth="1.2" opacity="0.45" />
        {[186, 238, 290, 342, 394, 446, 498, 550, 602, 654, 706, 758, 810, 862, 906].map((x, index) => (
          <path key={x} d={`M${x} ${314 + Math.abs(540 - x) * 0.12}l-7 24`} stroke="#5D3922" strokeWidth="0.9" opacity="0.45" />
        ))}
        <path d="M312 1052h454" stroke="#6B4328" strokeWidth="1" opacity="0.45" />
      </g>

      {/* mandap fabric */}
      <g opacity="0.9">
        <path d="M234 396c91 34 166 34 234 2 32 39 80 39 110 0 58 32 133 32 225-2v38c-89 42-166 40-228 5-32 41-81 41-113 0-66 34-140 36-228 1Z" fill="#FFF8EC" opacity="0.78" />
        <path d="M234 422c85 30 160 30 228 0M379 424c33 32 78 32 110 0M514 424c57 28 128 27 214-2" stroke="#D8C7AE" strokeWidth="1" opacity="0.65" />
        <path d="M197 430c-12 62-15 126-9 190M904 430c12 62 15 126 9 190" stroke="#FFF9EF" strokeWidth="10" opacity="0.45" strokeLinecap="round" />
        {/* hanging flower strings */}
        {[286, 336, 744, 794].map((x, index) => (
          <g key={x}>
            <path d={`M${x} 438c${index % 2 ? 8 : -8} 58 ${index % 2 ? -4 : 4} 116 0 172`} stroke="#71875A" strokeWidth="1.2" opacity="0.7" />
            {Array.from({ length: 5 }).map((_, petal) => (
              <circle key={petal} cx={x + (petal % 2 ? 5 : -4)} cy={472 + petal * 27} r={4.6 - petal * 0.25} fill={petal % 2 ? '#F2B7C0' : '#D96D85'} stroke="#A94C63" strokeWidth="0.40" />
            ))}
          </g>
        ))}
      </g>

      {/* vines */}
      <path
        d="M166 574C166 412 330 350 540 350s374 62 374 224"
        stroke="#5F7C4F"
        strokeWidth="2.4"
        opacity="0.9"
      />
      <path
        d="M126 690c-20 78-20 192-2 300M946 646c22 86 22 218 5 344"
        stroke="#5F7C4F"
        strokeWidth="2"
        opacity="0.85"
      />
      {ARCH_LEAVES.map(([x, y, rotate], index) => (
        <LeafMark key={index} x={x} y={y} rotate={rotate} scale={0.9 + (index % 3) * 0.12} color={index % 3 === 0 ? '#6F8B58' : index % 3 === 1 ? '#5E7C4E' : '#7C9664'} />
      ))}
      {POST_LEAVES.map(([x, y, rotate], index) => (
        <LeafMark key={index} x={x} y={y} rotate={rotate} scale={0.75 + (index % 2) * 0.16} color={index % 2 ? '#5E7C4E' : '#748F5C'} />
      ))}

      {/* roses along the arbour */}
      {[
        [150, 462, 62], [216, 380, 78], [296, 344, 72], [394, 326, 60], [530, 320, 66],
        [660, 326, 58], [758, 344, 52], [834, 376, 68], [886, 438, 72], [906, 520, 62],
        [132, 572, 52], [916, 596, 46], [120, 766, 58], [930, 806, 54], [128, 930, 46],
      ].map(([x, y, size], index) => (
        <g key={index}>
          <path d={`M${x - 18} ${y + size * 0.65}c-10-14-10-26 1-36M${x + 18} ${y + size * 0.62}c10-12 11-24 2-34`} stroke="#4F6B40" strokeWidth="1.2" opacity="0.8" />
          <Rose
            x={x - size / 2}
            y={y - size / 2}
            size={size}
            outer={index % 3 === 0 ? '#C95B74' : index % 3 === 1 ? '#D96D85' : '#B94A65'}
            mid={index % 3 === 0 ? '#E28CA0' : '#EDA8B5'}
            inner="#F5C2CA"
            core="#9E3B55"
          />
        </g>
      ))}
      {/* cream blossoms */}
      {[[244, 500], [806, 500], [184, 636], [886, 660], [152, 858], [924, 878], [282, 330], [790, 330]].map(([x, y], index) => (
        <g key={index} transform={`translate(${x} ${y})`}>
          {Array.from({ length: 5 }).map((_, petal) => (
            <ellipse key={petal} cx="0" cy="-6" rx="3.4" ry="6.2" fill="#FFF8E9" stroke="#D5C3A3" strokeWidth="0.45" transform={`rotate(${petal * 72})`} />
          ))}
          <circle r="2" fill="#D9A441" />
        </g>
      ))}

      {/* ---------------- picket fence ---------------- */}
      <g>
        <path d="M0 1048c180-10 340-7 540 0 218 8 378 5 540-2" stroke="#E8DFD1" strokeWidth="4" opacity="0.55" />
        {Array.from({ length: 19 }).map((_, index) => {
          const x = 28 + index * 55
          return (
            <g key={x}>
              <path d={`M${x} 1052l13-14 13 14v105H${x}Z`} fill={`url(#fence-${uid})`} stroke="#CDBFA9" strokeWidth="1" />
              <path d={`M${x + 5} 1070v76`} stroke="#E4D9C7" strokeWidth="1" />
            </g>
          )
        })}
        <rect x="0" y="1082" width="1080" height="11" fill="#FFFCF6" stroke="#D5C7B2" strokeWidth="1" />
        <rect x="0" y="1122" width="1080" height="12" fill="#FFFCF6" stroke="#D5C7B2" strokeWidth="1" />
        <path d="M0 1157c154 10 337 12 540 3 206-8 379-8 540 0v120H0Z" fill="#A9C58F" opacity="0.55" />
        {[54, 148, 246, 388, 512, 652, 786, 902, 1010].map((x, index) => (
          <g key={x} transform={`translate(${x} ${1180 + (index % 3) * 13})`}>
            <path d="M0 0v-28M-5-12c-10-2-13-8-11-15 9 0 14 5 15 13M5-16c9-1 13-6 12-13-8-1-13 3-15 10" stroke="#557346" strokeWidth="1.4" fill="#78955F" />
            <circle cx="0" cy="-30" r={index % 2 ? 5 : 4} fill={index % 2 ? '#F3B7C0' : '#E7C26D'} stroke="#A94C63" strokeWidth="0.4" />
          </g>
        ))}
      </g>
    </svg>
  )
}
