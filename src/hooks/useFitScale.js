import { useCallback, useLayoutEffect, useRef, useState } from 'react'

/**
 * Measures a container and returns the largest scale that fits a 1080×1350
 * invitation inside it. The canvas itself is never distorted or reflowed.
 */
export function useFitScale(containerRef, { zoom = 1, paddingX = 48, paddingY = 48 } = {}) {
  const [fitScale, setFitScale] = useState(0)
  const frame = useRef(0)

  const measure = useCallback(() => {
    const element = containerRef.current
    if (!element) return
    const { width, height } = element.getBoundingClientRect()
    if (!width || !height) return
    const availableWidth = Math.max(1, width - paddingX * 2)
    const availableHeight = Math.max(1, height - paddingY * 2)
    const next = Math.min(availableWidth / 1080, availableHeight / 1350)
    setFitScale((current) => (Math.abs(current - next) < 0.0005 ? current : next))
  }, [containerRef, paddingX, paddingY])

  useLayoutEffect(() => {
    const element = containerRef.current
    if (!element) return undefined

    measure()
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame.current)
      frame.current = requestAnimationFrame(measure)
    })
    observer.observe(element)

    window.addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(frame.current)
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [containerRef, measure])

  return {
    fitScale,
    scale: Math.max(0.02, fitScale * zoom),
  }
}
