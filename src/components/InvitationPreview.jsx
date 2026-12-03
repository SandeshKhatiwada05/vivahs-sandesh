import { Suspense, useMemo } from 'react'
import { resolveInvitation } from '../data/defaultInvitation'
import { getTemplateComponent } from '../templates/registry'

export const CANVAS_WIDTH = 1080
export const CANVAS_HEIGHT = 1350

export function CanvasSkeleton() {
  return (
    <div
      aria-hidden="true"
      style={{
        width: CANVAS_WIDTH,
        height: CANVAS_HEIGHT,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(145deg, #fbf4e7, #f3e6d2)',
        color: '#9a7a55',
        fontFamily: 'Marcellus, Georgia, serif',
        letterSpacing: '0.28em',
        fontSize: 15,
      }}
    >
      PREPARING YOUR INVITATION
    </div>
  )
}

/**
 * Renders a template at its true 1080×1350 size. Display scaling is handled by
 * the caller so the artwork is never reflowed or distorted.
 */
export function TemplateRenderer({ templateId, data, language = 'en' }) {
  const Template = getTemplateComponent(templateId)
  const resolved = useMemo(() => resolveInvitation(data), [data])

  return (
    <Suspense fallback={<CanvasSkeleton />}>
      <Template data={resolved} language={language} />
    </Suspense>
  )
}

export default function InvitationPreview({
  templateId,
  data,
  language = 'en',
  className = '',
  style,
}) {
  return (
    <div
      className={`invitation-preview ${className}`}
      style={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT, flex: 'none', ...style }}
    >
      <TemplateRenderer templateId={templateId} data={data} language={language} />
    </div>
  )
}
