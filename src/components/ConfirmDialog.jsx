import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'danger',
  onConfirm,
  onCancel,
}) {
  const confirmRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onCancel()
      if (event.key === 'Enter') onConfirm()
    }
    window.addEventListener('keydown', onKeyDown)
    window.setTimeout(() => confirmRef.current?.focus(), 40)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [open, onCancel, onConfirm])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1c0b0d]/45 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onCancel()
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-md rounded-sm border border-ink/15 bg-ivory p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="confirm-title" className="font-display text-[1.6rem] leading-tight text-ink">
                  {title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{description}</p>
              </div>
              <button
                type="button"
                onClick={onCancel}
                className="rounded-sm p-1.5 text-ink/40 transition-colors hover:bg-ink/5 hover:text-ink/70"
                aria-label="Close dialog"
              >
                <X size={17} />
              </button>
            </div>

            <div className="mt-7 flex justify-end gap-2">
              <button type="button" onClick={onCancel} className="btn-ghost">
                {cancelLabel}
              </button>
              <button
                ref={confirmRef}
                type="button"
                onClick={onConfirm}
                className={`inline-flex items-center justify-center rounded-[2px] px-5 py-2.5 font-roman text-[0.68rem] uppercase tracking-[0.16em] text-cream transition-colors ${
                  tone === 'danger' ? 'bg-burgundy hover:bg-burgundy-700' : 'bg-ink hover:bg-ink/85'
                }`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
