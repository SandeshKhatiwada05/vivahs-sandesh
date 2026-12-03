import { useId } from 'react'

export function MarigoldFlower({
  size = 60,
  outer = '#E59A2C',
  mid = '#F4B63F',
  inner = '#F8D472',
  core = '#C9741D',
  className = '',
  style,
  x,
  y,
}) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg
      width={size}
      height={size}
      x={x}
      y={y}
      viewBox="0 0 100 100"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`mg-${uid}`} cx="42%" cy="36%" r="68%">
          <stop offset="0%" stopColor={inner} />
          <stop offset="100%" stopColor={mid} />
        </radialGradient>
      </defs>
      <g>
        {Array.from({ length: 12 }).map((_, index) => (
          <ellipse
            key={`o-${index}`}
            cx="50"
            cy="27"
            rx="9.6"
            ry="18"
            fill={outer}
            transform={`rotate(${index * 30} 50 50)`}
            opacity="0.98"
          />
        ))}
        {Array.from({ length: 10 }).map((_, index) => (
          <ellipse
            key={`m-${index}`}
            cx="50"
            cy="34"
            rx="7.8"
            ry="14.5"
            fill={`url(#mg-${uid})`}
            transform={`rotate(${index * 36 + 18} 50 50)`}
            opacity="0.96"
          />
        ))}
        {Array.from({ length: 8 }).map((_, index) => (
          <ellipse
            key={`i-${index}`}
            cx="50"
            cy="41"
            rx="5.2"
            ry="9.5"
            fill={inner}
            transform={`rotate(${index * 45 + 10} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="8.5" fill={core} />
        <circle cx="47" cy="47" r="2.2" fill={inner} opacity="0.55" />
      </g>
    </svg>
  )
}

export function Leaf({ color = '#5E7444', vein = '#8FA26D', width = 44, rotation = 0, style }) {
  return (
    <svg
      width={width}
      height={width * 0.58}
      viewBox="0 0 44 26"
      fill="none"
      aria-hidden="true"
      style={{ transform: `rotate(${rotation}deg)`, ...style }}
    >
      <path
        d="M1 13C5 4 17 0 30 1c6 .5 11 3 13 8-5 8-15 13-25 13-7 0-13-3-17-9Z"
        fill={color}
      />
      <path d="M3 13c8-1 19-4 36-8" stroke={vein} strokeWidth="1" opacity="0.65" />
      <path d="M12 15c2-4 5-6 9-8M22 13c2-3 5-5 8-6" stroke={vein} strokeWidth="0.7" opacity="0.55" />
    </svg>
  )
}

export function MarigoldCluster({ scale = 1, pink = false, className = '', style }) {
  const outer = pink ? '#D96D85' : '#E59A2C'
  const mid = pink ? '#EE97A8' : '#F4B63F'
  const inner = pink ? '#F8C4CD' : '#F8D472'
  const core = pink ? '#A94C63' : '#C9741D'
  return (
    <div
      className={className}
      style={{ position: 'relative', width: 190 * scale, height: 160 * scale, ...style }}
      aria-hidden="true"
    >
      <Leaf
        color={pink ? '#66805A' : '#5E7444'}
        width={94 * scale}
        rotation={-28}
        style={{ position: 'absolute', left: 62 * scale, top: 74 * scale }}
      />
      <Leaf
        color={pink ? '#789167' : '#6D804D'}
        width={82 * scale}
        rotation={26}
        style={{ position: 'absolute', left: 18 * scale, top: 96 * scale }}
      />
      <Leaf
        color="#4F6A3D"
        width={70 * scale}
        rotation={-62}
        style={{ position: 'absolute', left: 112 * scale, top: 30 * scale }}
      />
      <MarigoldFlower
        size={86 * scale}
        outer={outer}
        mid={mid}
        inner={inner}
        core={core}
        style={{ position: 'absolute', left: 4 * scale, top: 32 * scale }}
      />
      <MarigoldFlower
        size={104 * scale}
        outer={outer}
        mid={mid}
        inner={inner}
        core={core}
        style={{ position: 'absolute', left: 66 * scale, top: 2 * scale }}
      />
      <MarigoldFlower
        size={72 * scale}
        outer={outer}
        mid={mid}
        inner={inner}
        core={core}
        style={{ position: 'absolute', left: 112 * scale, top: 48 * scale }}
      />
      <MarigoldFlower
        size={51 * scale}
        outer={pink ? '#C95E79' : '#D98524'}
        mid={mid}
        inner={inner}
        core={core}
        style={{ position: 'absolute', left: 66 * scale, top: 92 * scale }}
      />
    </div>
  )
}

/**
 * An asymmetric floral garland that hangs across the top of the canvas.
 * Flowers are positioned along a quadratic curve in SVG coordinates.
 */
export function MarigoldGarland({
  width = 1080,
  startX = 70,
  endX = 1010,
  y = 62,
  sag = 112,
  showPink = true,
}) {
  const count = 15
  const points = []
  for (let index = 0; index < count; index += 1) {
    const t = index / (count - 1)
    const x = startX + (endX - startX) * t
    const curveY = y + Math.sin(Math.PI * t) * sag
    points.push({ x, y: curveY, t })
  }
  return (
    <svg
      width={width}
      height={y + sag + 60}
      viewBox={`0 0 ${width} ${y + sag + 60}`}
      fill="none"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <path
        d={`M${startX} ${y} Q${width / 2} ${y + sag * 2.1} ${endX} ${y}`}
        stroke="#7A5A2E"
        strokeWidth="1.4"
        opacity="0.55"
      />
      {points.map((point, index) => {
        const size = 30 + (index % 3) * 9
        const pink = showPink && index % 4 === 1
        const outer = pink ? '#D96D85' : index % 2 ? '#E59A2C' : '#DE8C27'
        const mid = pink ? '#EE97A8' : '#F4B63F'
        const inner = pink ? '#F8C4CD' : '#F8D472'
        const core = pink ? '#A94C63' : '#C9741D'
        return (
          <g key={index} transform={`translate(${point.x - size / 2} ${point.y - size / 2})`}>
            {index % 3 === 0 ? (
              <ellipse
                cx={size / 2 - 10}
                cy={size / 2 + 8}
                rx={13}
                ry={5}
                fill="#55703F"
                transform={`rotate(-35 ${size / 2} ${size / 2})`}
              />
            ) : null}
            <MarigoldFlower size={size} outer={outer} mid={mid} inner={inner} core={core} />
          </g>
        )
      })}
      <path
        d={`M${startX} ${y} Q${width / 2} ${y + sag * 2.1} ${endX} ${y}`}
        stroke="#9B793F"
        strokeWidth="0.7"
        opacity="0.5"
        strokeDasharray="2 6"
      />
    </svg>
  )
}

/** Full-canvas vine and leaf border for the Marigold design. */
export function LeafVineBorder({ inset = 22 }) {
  const leaves = []
  const edge = 1080
  const height = 1350

  for (let y = 98; y < height - 90; y += 58) {
    const side = Math.round((y - 98) / 58) % 2 === 0
    leaves.push({ x: inset + 12, y, rotate: side ? 24 : 160, scale: side ? 0.72 : 0.56 })
    leaves.push({ x: edge - inset - 40, y: y + 24, rotate: side ? 200 : -22, scale: side ? 0.66 : 0.78 })
  }
  for (let x = 122; x < edge - 110; x += 62) {
    const top = Math.round((x - 122) / 62) % 2 === 0
    leaves.push({ x, y: inset + 12, rotate: top ? 112 : -68, scale: top ? 0.62 : 0.48 })
    leaves.push({ x: x + 22, y: height - inset - 30, rotate: top ? -116 : 70, scale: top ? 0.52 : 0.66 })
  }

  return (
    <svg
      width="1080"
      height="1350"
      viewBox="0 0 1080 1350"
      fill="none"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <path
        d={`M${inset + 50} ${inset + 70}C${inset - 2} 300 ${inset + 34} 760 ${inset + 32} 1120c1 82 8 142 40 196`}
        stroke="#5C7444"
        strokeWidth="1.6"
        opacity="0.72"
      />
      <path
        d={`M${edge - inset - 54} ${inset + 72}c36 192 18 620 8 850-6 154-14 258-58 324`}
        stroke="#5C7444"
        strokeWidth="1.6"
        opacity="0.72"
      />
      <path
        d={`M${inset + 58} ${inset + 34}c230-21 620-14 908 8`}
        stroke="#5C7444"
        strokeWidth="1.4"
        opacity="0.6"
      />
      <path
        d={`M${inset + 42} ${height - inset - 32}c242 17 668 13 936-12`}
        stroke="#5C7444"
        strokeWidth="1.4"
        opacity="0.6"
      />
      {leaves.map((leaf, index) => (
        <g key={index} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotate}) scale(${leaf.scale})`}>
          <path
            d="M0 0C8-10 24-13 40-7 29 6 14 10 0 0Z"
            fill={index % 3 === 0 ? '#6B824F' : index % 3 === 1 ? '#55703F' : '#7C905D'}
          />
          <path d="M2 0c12-3 24-5 34-6" stroke="#A9B88E" strokeWidth="1" opacity="0.55" />
        </g>
      ))}
      {/* little cream blossoms tucked into the vine */}
      {[220, 560, 940].map((y, index) => (
        <g key={y} transform={`translate(${index % 2 ? 932 : 48} ${y})`}>
          {Array.from({ length: 5 }).map((_, petal) => (
            <ellipse
              key={petal}
              cx="0"
              cy="-9"
              rx="4.5"
              ry="9"
              fill="#FBF4E5"
              stroke="#C8B387"
              strokeWidth="0.5"
              transform={`rotate(${petal * 72})`}
            />
          ))}
          <circle r="2.6" fill="#D9A441" />
        </g>
      ))}
    </svg>
  )
}
