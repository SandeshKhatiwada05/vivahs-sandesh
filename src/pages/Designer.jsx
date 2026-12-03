import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Minus,
  PenLine,
  Plus,
  RotateCcw,
  Scan,
  X,
} from 'lucide-react'
import InvitationForm from '../components/InvitationForm'
import InvitationPreview from '../components/InvitationPreview'
import ExportControls from '../components/ExportControls'
import ConfirmDialog from '../components/ConfirmDialog'
import BrandMark from '../components/BrandMark'
import { useFitScale } from '../hooks/useFitScale'
import { getTemplate, TEMPLATES } from '../data/templates'
import { getFormCopy, LANGUAGES } from '../utils/localization'

const CANVAS_WIDTH = 1080
const CANVAS_HEIGHT = 1350

function Toast({ toast }) {
  const styles =
    toast.type === 'error'
      ? 'border-red-200 bg-[#FFF6F4] text-[#7A1D16]'
      : toast.type === 'info'
        ? 'border-ink/10 bg-[#FFFDF8] text-ink/75'
        : 'border-emerald-200 bg-[#F4FBF5] text-[#1F5130]'
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={`flex max-w-sm items-start gap-2.5 rounded-sm border px-4 py-3 text-[0.78rem] leading-relaxed shadow-lg ${styles}`}
      role="status"
      aria-live="polite"
    >
      <span className="mt-0.5 shrink-0">
        {toast.type === 'success' ? <Check size={14} /> : <span className="block h-2 w-2 rounded-full bg-current" />}
      </span>
      <span>{toast.message}</span>
    </motion.div>
  )
}

export default function Designer({ templateId, invitation, onHome, onTemplateChange }) {
  const {
    data,
    updateField,
    language,
    setLanguage,
    reset,
    filledCount,
    totalFields,
    completion,
    isDirty,
  } = invitation
  const copy = getFormCopy(language)
  const template = useMemo(() => getTemplate(templateId), [templateId])

  const workspaceRef = useRef(null)
  const exportNodeRef = useRef(null)
  const [zoom, setZoom] = useState(1)
  const [tab, setTab] = useState('content')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const { scale } = useFitScale(workspaceRef, { zoom, paddingX: 28, paddingY: 76 })

  const notify = useCallback((next) => {
    setToast({ ...next, id: Date.now() })
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 4200)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (!drawerOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [drawerOpen])

  const changeTemplate = (nextId) => {
    if (nextId === templateId) return
    onTemplateChange(nextId)
    setZoom(1)
  }

  const confirmReset = () => {
    reset()
    setResetOpen(false)
    setTab('content')
    notify({ type: 'info', message: 'All fields cleared. Blank fields now show the display defaults.' })
  }

  const formProps = {
    data,
    onChange: updateField,
    language,
    onLanguageChange: setLanguage,
    templateId,
    onTemplateChange: changeTemplate,
    copy,
    completion,
    filledCount,
    totalFields,
    onReset: () => setResetOpen(true),
    tab,
    onTabChange: setTab,
  }

  return (
    <div className="studio-shell">
      {/* ---------------- Studio toolbar ---------------- */}
      <header className="workspace-toolbar relative z-30 flex h-[60px] shrink-0 items-center gap-2.5 border-x-0 border-t-0 px-3 sm:px-5">
        <button
          type="button"
          onClick={onHome}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-sm px-2 font-roman text-[0.64rem] uppercase tracking-[0.14em] text-ink/60 transition-colors hover:bg-ink/[0.05] hover:text-burgundy"
          aria-label="Back to home"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span className="hidden sm:inline">Home</span>
        </button>

        <span className="hidden h-6 w-px shrink-0 bg-ink/10 sm:block" aria-hidden="true" />

        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <BrandMark size={28} />
          <span className="hidden leading-none xl:block">
            <span className="block font-display text-[0.82rem] tracking-[0.04em] text-burgundy">
              Vivah&rsquo;s Sandesh
            </span>
            <span className="mt-0.5 block text-[0.53rem] font-semibold uppercase tracking-[0.22em] text-ink/35">
              Invitation studio
            </span>
          </span>
        </div>

        <div className="relative min-w-0 flex-1 sm:max-w-[230px] sm:flex-none">
          <label htmlFor="template-switcher" className="sr-only">
            Invitation design
          </label>
          <select
            id="template-switcher"
            value={templateId}
            onChange={(event) => changeTemplate(event.target.value)}
            className="h-9 w-full appearance-none truncate rounded-sm border border-ink/15 bg-white/70 pl-3 pr-8 font-roman text-[0.68rem] uppercase tracking-[0.12em] text-ink/65 outline-none transition-colors hover:border-burgundy/35"
          >
            {TEMPLATES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.numeral} · {item.name}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-ink/40"
            aria-hidden="true"
          />
        </div>

        <span className="ml-1 hidden items-center gap-1.5 rounded-sm border border-emerald-700/15 bg-emerald-50 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-emerald-800/80 lg:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          Live
        </span>

        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <div className="mr-1 hidden items-center rounded-sm border border-ink/15 bg-white/60 p-0.5 md:flex" role="group" aria-label="Language">
            {LANGUAGES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLanguage(item.id)}
                aria-pressed={language === item.id}
                className={`rounded-[1px] px-2.5 py-1.5 font-roman text-[0.62rem] uppercase tracking-[0.1em] transition-all ${
                  language === item.id ? 'bg-burgundy text-cream' : 'text-ink/45 hover:text-ink/70'
                }`}
              >
                {item.short}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setResetOpen(true)}
            disabled={!isDirty}
            className="hidden h-9 w-9 items-center justify-center rounded-sm border border-ink/15 bg-white/60 text-ink/50 transition-colors hover:border-burgundy/35 hover:text-burgundy disabled:cursor-not-allowed disabled:opacity-35 sm:inline-flex"
            aria-label={copy.reset}
            title={copy.reset}
          >
            <RotateCcw size={14} />
          </button>

          <ExportControls
            nodeRef={exportNodeRef}
            templateId={templateId}
            data={data}
            onNotify={notify}
            variant="compact"
          />
        </div>
      </header>

      {/* ---------------- Studio body ---------------- */}
      <div className="relative flex min-h-0 flex-1">
        <aside className="editor-panel hidden w-[344px] shrink-0 flex-col lg:flex xl:w-[368px]">
          <InvitationForm {...formProps} />
        </aside>

        <main className="relative flex min-w-0 flex-1 flex-col">
          <div ref={workspaceRef} className="studio-workspace thin-scrollbar flex-1 overflow-auto">
            <div className="flex min-h-full min-w-full p-3 pb-20 sm:p-6 sm:pb-24 lg:p-8 lg:pb-24">
              <div
                className="m-auto shrink-0"
                style={{ width: CANVAS_WIDTH * scale, height: CANVAS_HEIGHT * scale }}
              >
                <div
                  className="shadow-canvas"
                  style={{
                    width: CANVAS_WIDTH,
                    height: CANVAS_HEIGHT,
                    transform: `scale(${scale})`,
                    transformOrigin: 'top left',
                  }}
                >
                  <InvitationPreview templateId={templateId} data={data} language={language} />
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center px-3 sm:bottom-4">
            <div className="workspace-toolbar pointer-events-auto flex items-center gap-0.5 rounded-sm p-1">
              <button
                type="button"
                onClick={() => setZoom((current) => Math.max(0.5, Math.round((current - 0.15) * 100) / 100))}
                disabled={zoom <= 0.5}
                className="flex h-8 w-8 items-center justify-center rounded-[1px] text-ink/60 transition-colors hover:bg-ink/[0.06] disabled:opacity-30"
                aria-label="Zoom out"
              >
                <Minus size={14} />
              </button>
              <span className="min-w-[52px] text-center font-roman text-[0.66rem] tabular-nums tracking-[0.08em] text-ink/55">
                {Math.round(scale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((current) => Math.min(2, Math.round((current + 0.15) * 100) / 100))}
                disabled={zoom >= 2}
                className="flex h-8 w-8 items-center justify-center rounded-[1px] text-ink/60 transition-colors hover:bg-ink/[0.06] disabled:opacity-30"
                aria-label="Zoom in"
              >
                <Plus size={14} />
              </button>
              <span className="mx-0.5 h-5 w-px bg-ink/10" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setZoom(1)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-[1px] px-2.5 font-roman text-[0.62rem] uppercase tracking-[0.12em] transition-colors ${
                  zoom === 1 ? 'bg-burgundy text-cream' : 'text-ink/55 hover:bg-ink/[0.06]'
                }`}
                aria-label="Fit to screen"
              >
                <Scan size={13} />
                <span className="hidden sm:inline">Fit</span>
              </button>
            </div>
          </div>

          <p className="pointer-events-none absolute left-4 top-4 hidden rounded-sm bg-white/65 px-2.5 py-1 font-roman text-[0.56rem] uppercase tracking-[0.22em] text-ink/40 backdrop-blur sm:block">
            {template.name} · {CANVAS_WIDTH} × {CANVAS_HEIGHT}
          </p>
        </main>
      </div>

      {/* ---------------- Mobile edit bar ---------------- */}
      <div className="flex shrink-0 items-center gap-2 border-t border-ink/10 bg-ivory px-3 py-2.5 lg:hidden">
        <button
          type="button"
          onClick={() => {
            setTab('content')
            setDrawerOpen(true)
          }}
          className="flex flex-1 items-center gap-3 rounded-sm border border-ink/15 bg-white px-3 py-2 text-left"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[1px] bg-burgundy/[0.07] text-burgundy">
            <PenLine size={14} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-roman text-[0.66rem] uppercase tracking-[0.14em] text-ink/70">
              Edit invitation
            </span>
            <span className="mt-1 block text-[0.64rem] text-ink/40">
              {filledCount} of {totalFields} fields · {completion}% complete
            </span>
          </span>
          <ChevronDown size={15} className="rotate-180 text-ink/35" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => {
            setTab('design')
            setDrawerOpen(true)
          }}
          className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-sm border border-ink/15 bg-white text-burgundy/75"
          aria-label={copy.design}
        >
          <BrandMark size={24} />
        </button>
      </div>

      {/* ---------------- Mobile drawer ---------------- */}
      <AnimatePresence>
        {drawerOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-[#1c0b0d]/40 backdrop-blur-[2px] lg:hidden"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setDrawerOpen(false)
            }}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              className="absolute inset-x-0 bottom-0 flex h-[88dvh] flex-col overflow-hidden rounded-t-sm border-t border-ink/15 bg-ivory shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Edit invitation"
            >
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-ink/10 px-4 py-3">
                <div>
                  <p className="font-roman text-[0.7rem] uppercase tracking-[0.16em] text-ink/70">
                    {tab === 'content' ? copy.content : copy.designTitle}
                  </p>
                  <p className="mt-1 text-[0.62rem] text-ink/40">{copy.saved}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-sm border border-ink/15 bg-white p-2 text-ink/50"
                  aria-label="Close editor"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="min-h-0 flex-1">
                <InvitationForm {...formProps} />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* ---------------- Export stage (offscreen, full size) ---------------- */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-12000px',
          top: 0,
          width: CANVAS_WIDTH,
          height: CANVAS_HEIGHT,
          overflow: 'hidden',
          pointerEvents: 'none',
          zIndex: -50,
        }}
      >
        <div ref={exportNodeRef} style={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT }}>
          <InvitationPreview templateId={templateId} data={data} language={language} />
        </div>
      </div>

      {/* ---------------- Print portal ---------------- */}
      {typeof document !== 'undefined'
        ? createPortal(
            <div className="print-scale">
              <InvitationPreview templateId={templateId} data={data} language={language} />
            </div>,
            document.getElementById('print-root') ?? document.body,
          )
        : null}

      <ConfirmDialog
        open={resetOpen}
        title={copy.reset}
        description={copy.resetConfirm}
        confirmLabel={copy.reset}
        cancelLabel={language === 'ne' ? 'रद्द गर्नुहोस्' : 'Keep my words'}
        onConfirm={confirmReset}
        onCancel={() => setResetOpen(false)}
      />

      <div className="pointer-events-none fixed bottom-20 right-4 z-[80] flex justify-end px-1 lg:bottom-5 lg:right-5">
        <AnimatePresence>{toast ? <Toast key={toast.id} toast={toast} /> : null}</AnimatePresence>
      </div>
    </div>
  )
}
