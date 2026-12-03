import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import ScaledCanvas from './ScaledCanvas'
import InvitationPreview from './InvitationPreview'

export default function TemplateCard({ template, data, language, onSelect, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <button
        type="button"
        onClick={() => onSelect(template.id)}
        className="plate-frame relative block w-full overflow-hidden p-2.5 text-left transition-colors duration-500 hover:border-burgundy/30"
        aria-label={`Open the ${template.name} invitation in the studio`}
      >
        <div className="relative overflow-hidden">
          <ScaledCanvas className="aspect-[4/5] w-full" ariaLabel={`${template.name} wedding invitation preview`}>
            <InvitationPreview templateId={template.id} data={data} language={language} />
          </ScaledCanvas>

          <span className="absolute left-2.5 top-2.5 border border-white/50 bg-[#FCF9F3]/85 px-2.5 py-1 font-roman text-[0.58rem] tracking-[0.22em] text-burgundy/80 backdrop-blur">
            {template.numeral}
          </span>

          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c0b0d]/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <span className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between gap-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="font-roman text-[0.58rem] uppercase tracking-[0.22em] text-[#F7ECD6]/85">
              {template.categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 border border-[#F7ECD6]/30 bg-[#FCF9F3]/90 px-3 py-1.5 font-roman text-[0.6rem] uppercase tracking-[0.18em] text-burgundy">
              Open in studio
              <ArrowUpRight size={12} aria-hidden="true" />
            </span>
          </span>
        </div>
      </button>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2.5">
            <h3 className="truncate font-display text-[1.28rem] leading-tight text-ink">{template.name}</h3>
            <span className="shrink-0 font-deva text-[0.7rem] text-ink/35">{template.nepaliName}</span>
          </div>
          <p className="mt-1 truncate text-[0.78rem] text-ink/50">{template.tagline}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1 pt-1.5" aria-hidden="true">
          {template.palette.map((color) => (
            <span
              key={color}
              className="h-2.5 w-2.5 rounded-full ring-1 ring-inset ring-black/10"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelect(template.id)}
        className="rule-link mt-3 self-start !text-[0.62rem]"
      >
        Open in studio
        <ArrowUpRight size={12} aria-hidden="true" />
      </button>
    </motion.article>
  )
}
