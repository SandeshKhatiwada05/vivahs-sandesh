import { useRef } from 'react'
import { useFitScale } from '../hooks/useFitScale'
import { CANVAS_HEIGHT, CANVAS_WIDTH } from './InvitationPreview'

/**
 * Fits an exact 1080×1350 invitation into an arbitrary frame without ever
 * distorting the artwork. The outer box keeps its own layout height, so cards
 * and hero visuals stay stable while the inner canvas scales uniformly.
 */
export default function ScaledCanvas({
  children,
  className = '',
  zoom = 1,
  paddingX = 0,
  paddingY = 0,
  ariaLabel,
}) {
  const frameRef = useRef(null)
  const { scale } = useFitScale(frameRef, { zoom, paddingX, paddingY })

  return (
    <div
      ref={frameRef}
      className={`scaled-canvas ${className}`}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        minWidth: 0,
        minHeight: 0,
      }}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
    >
      <div
        style={{
          width: CANVAS_WIDTH * scale,
          height: CANVAS_HEIGHT * scale,
          flex: 'none',
          position: 'relative',
        }}
      >
        <div
          style={{
            width: CANVAS_WIDTH,
            height: CANVAS_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
