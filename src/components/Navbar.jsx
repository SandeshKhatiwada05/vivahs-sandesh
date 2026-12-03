import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import BrandMark from './BrandMark'

const LINKS = [
  { href: '#designs', label: 'Designs', index: '01' },
  { href: '#how-it-works', label: 'Process', index: '02' },
  { href: '#why-us', label: 'Details', index: '03' },
]

export default function Navbar({ onStart, onHome, variant = 'home', isDirty = false }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isDesigner = variant === 'designer'

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled || isDesigner
          ? 'border-b border-ink/10 bg-paper/95 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center gap-4 px-5 sm:px-8">
        <button
          type="button"
          onClick={onHome}
          className="group flex shrink-0 items-center gap-3 rounded-sm text-left"
          aria-label="Vivah's Sandesh home"
        >
          <BrandMark size={38} className="transition-transform duration-500 group-hover:-rotate-3" />
          <span className="leading-none">
            <span className="block font-roman text-[1.02rem] tracking-[0.08em] text-burgundy">
              Vivah&rsquo;s Sandesh
            </span>
            <span className="mt-1.5 block text-[0.56rem] font-medium uppercase tracking-[0.3em] text-ink/40">
              Wedding stationery · Nepal
            </span>
          </span>
        </button>

        {!isDesigner ? (
          <nav className="ml-auto hidden items-center gap-8 lg:flex" aria-label="Primary">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group inline-flex items-baseline gap-2 text-ink/60 transition-colors hover:text-burgundy"
              >
                <span className="font-roman text-[0.56rem] tracking-[0.18em] text-burgundy/40">{link.index}</span>
                <span className="font-roman text-[0.72rem] uppercase tracking-[0.2em]">{link.label}</span>
              </a>
            ))}
          </nav>
        ) : (
          <span className="ml-auto hidden items-center gap-2 text-[0.72rem] font-medium text-ink/40 sm:flex">
            <span className="h-1 w-1 rounded-full bg-burgundy/50" aria-hidden="true" />
            {isDirty ? 'Your words are kept in this session' : 'Begin with any field'}
          </span>
        )}

        <div className={`${isDesigner ? 'ml-3' : 'ml-auto lg:ml-8'} flex items-center gap-2`}>
          {isDesigner ? (
            <button type="button" onClick={onHome} className="btn-ghost !px-3.5 !py-2 !text-[0.66rem]">
              Back to home
            </button>
          ) : (
            <button
              type="button"
              onClick={onStart}
              className="btn-primary group hidden !gap-2 !px-5 !py-3 !text-[0.66rem] sm:inline-flex"
            >
              {isDirty ? 'Continue' : 'Begin an invitation'}
              <ArrowUpRight
                size={13}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          )}

          {!isDesigner ? (
            <button
              type="button"
              onClick={() => setOpen((current) => !current)}
              className="rounded-sm border border-ink/20 bg-transparent p-2.5 text-ink/70 lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          ) : null}
        </div>
      </div>

      {open && !isDesigner ? (
        <div className="border-t border-ink/10 bg-paper/95 px-5 pb-6 pt-2 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-3 border-b border-ink/10 py-3.5 text-ink/70"
              >
                <span className="font-roman text-[0.56rem] tracking-[0.18em] text-burgundy/40">{link.index}</span>
                <span className="font-roman text-[0.78rem] uppercase tracking-[0.18em]">{link.label}</span>
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              onStart()
            }}
            className="btn-primary mt-5 w-full"
          >
            {isDirty ? 'Continue your invitation' : 'Begin an invitation'}
          </button>
        </div>
      ) : null}
    </header>
  )
}
