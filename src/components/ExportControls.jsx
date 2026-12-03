import { useState } from 'react'
import { Check, Download, FileText, Loader2, Printer } from 'lucide-react'
import { preloadTemplate } from '../templates/registry'
import { exportPNG } from '../utils/exportPNG'
import { exportPDF } from '../utils/exportPDF'
import { invitationFileName } from '../utils/download'
import { waitForAssets } from '../utils/waitForAssets'

const pause = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms))

const BUTTONS = [
  { id: 'png', label: 'PNG', icon: Download, compact: 'PNG' },
  { id: 'pdf', label: 'PDF', icon: FileText, compact: 'PDF' },
  { id: 'print', label: 'Print', icon: Printer, compact: 'Print' },
]

export default function ExportControls({
  nodeRef,
  templateId,
  data,
  onNotify,
  variant = 'compact',
  className = '',
}) {
  const [busy, setBusy] = useState(null)
  const [done, setDone] = useState(null)

  const prepare = async () => {
    await preloadTemplate(templateId)
    // Give the hidden, full-size canvas a frame to finish mounting.
    await pause(90)
    const node = nodeRef.current
    if (!node) throw new Error('The invitation canvas is still loading. Please try again.')
    return node
  }

  const run = async (kind) => {
    if (busy) return
    setBusy(kind)
    setDone(null)
    try {
      const node = await prepare()

      if (kind === 'png') {
        await exportPNG(node, invitationFileName(data, 'png'))
        onNotify?.({ type: 'success', message: 'PNG downloaded — 2160 × 2700 px, ready to share.' })
      } else if (kind === 'pdf') {
        await exportPDF(node, invitationFileName(data, 'pdf'))
        onNotify?.({ type: 'success', message: 'Print-ready PDF downloaded at 8 × 10 inches.' })
      } else {
        await waitForAssets(node)
        onNotify?.({ type: 'info', message: 'Opening the print dialog — choose 8 × 10 in for best results.' })
        window.setTimeout(() => window.print(), 350)
      }

      setDone(kind)
      window.setTimeout(() => setDone((current) => (current === kind ? null : current)), 2200)
    } catch (error) {
      console.error(error)
      onNotify?.({
        type: 'error',
        message:
          error?.message?.includes('not ready') || error?.message?.includes('loading')
            ? error.message
            : 'Export could not finish. Please keep the preview visible and try again.',
      })
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className={`flex items-center gap-2 ${className}`} role="group" aria-label="Export invitation">
      {BUTTONS.map(({ id, label, compact, icon: Icon }) => {
        const isBusy = busy === id
        const isDone = done === id
        return (
          <button
            key={id}
            type="button"
            onClick={() => run(id)}
            disabled={Boolean(busy)}
            aria-label={`${label} invitation`}
            className={
              variant === 'panel'
                ? 'flex flex-1 items-center justify-center gap-2 rounded-[2px] border border-ink/15 bg-white px-3 py-2.5 font-roman text-[0.64rem] uppercase tracking-[0.14em] text-ink/70 transition-colors hover:border-burgundy/40 hover:text-burgundy disabled:opacity-55'
                : 'inline-flex items-center gap-1.5 rounded-[2px] border border-ink/15 bg-white/80 px-3 py-2 font-roman text-[0.62rem] uppercase tracking-[0.12em] text-ink/65 transition-colors hover:border-burgundy/40 hover:text-burgundy disabled:opacity-55'
            }
          >
            {isBusy ? (
              <Loader2 size={14} className="animate-spin" aria-hidden="true" />
            ) : isDone ? (
              <Check size={14} className="text-emerald-600" aria-hidden="true" />
            ) : (
              <Icon size={14} aria-hidden="true" />
            )}
            <span className={variant === 'panel' ? '' : 'hidden sm:inline'}>
              {isBusy ? 'Working…' : label}
            </span>
            {variant !== 'panel' ? <span className="sm:hidden">{compact}</span> : null}
          </button>
        )
      })}
    </div>
  )
}
