import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TemplateCard from './TemplateCard'
import { TEMPLATE_CATEGORIES, TEMPLATES } from '../data/templates'
import { SAMPLE_INVITATION } from '../data/sampleInvitation'

export default function TemplateGallery({ onSelect }) {
  const [category, setCategory] = useState('all')

  const filtered = useMemo(
    () => (category === 'all' ? TEMPLATES : TEMPLATES.filter((template) => template.category === category)),
    [category],
  )

  return (
    <section id="designs" className="scroll-mt-24 border-b border-ink/10 py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-9 border-b border-ink/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="section-index">01 — The collection</p>
            <h2 className="mt-4 text-balance font-display text-[2.6rem] leading-[0.98] tracking-[-0.02em] text-ink sm:text-[3.4rem]">
              Six invitations, one unmistakably Nepali heart.
            </h2>
            <p className="mt-5 max-w-xl font-serif text-[1.1rem] leading-relaxed text-ink/60">
              Every plate is drawn from scratch — marigolds and mandaps, temple gold and
              Mithila kohbar. Start with any of them; your words follow you.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-x-5 gap-y-2"
            role="tablist"
            aria-label="Filter invitation designs"
          >
            {TEMPLATE_CATEGORIES.map((item) => {
              const active = category === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item.id)}
                  className={`border-b pb-1.5 font-roman text-[0.66rem] uppercase tracking-[0.2em] transition-colors ${
                    active
                      ? 'border-burgundy text-burgundy'
                      : 'border-transparent text-ink/45 hover:border-ink/20 hover:text-ink/75'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((template, index) => (
              <TemplateCard
                key={template.id}
                template={template}
                data={SAMPLE_INVITATION}
                language="ne"
                index={index}
                onSelect={onSelect}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-14 text-center text-[0.72rem] tracking-wide text-ink/40">
          Previews show sample wording. Your own invitation begins with a completely blank form.
        </p>
      </div>
    </section>
  )
}
