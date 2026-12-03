import { motion } from 'framer-motion'
import {
  ArrowRight,
  Download,
  Feather,
  Languages,
  PenLine,
  Printer,
  ShieldCheck,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import TemplateGallery from '../components/TemplateGallery'
import ScaledCanvas from '../components/ScaledCanvas'
import InvitationPreview from '../components/InvitationPreview'
import { SAMPLE_INVITATION } from '../data/sampleInvitation'

const EASE = [0.22, 1, 0.36, 1]

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay, ease: EASE },
  }),
}

const STEPS = [
  {
    number: '01',
    icon: PenLine,
    title: 'Choose a design',
    body: 'Six original 4:5 invitations, from marigold gardens to royal temple gold. Switch at any point — the wording follows you.',
  },
  {
    number: '02',
    icon: Feather,
    title: 'Write your story',
    body: 'Add names, parents, dates, venues and blessings. Blank fields fall back to tasteful display wording, never invented details.',
  },
  {
    number: '03',
    icon: Download,
    title: 'Export and share',
    body: 'A crisp PNG for WhatsApp, a print-ready 8 × 10 PDF, or send it straight to your printer. Everything renders in your browser.',
  },
]

const FEATURES = [
  {
    icon: Languages,
    title: 'Devanagari, set properly',
    body: 'Self-hosted Noto Serif and Sans Devanagari with adjusted line-height, so names and blessings sit on the page instead of looking pasted on.',
  },
  {
    icon: Printer,
    title: 'The export is the artwork',
    body: 'The preview is a true 1080 × 1350 canvas. PNG, PDF and print all come from that same stage, with nothing reflowed behind your back.',
  },
  {
    icon: ShieldCheck,
    title: 'Private by design',
    body: 'No account, no uploads. Your invitation is composed locally and never leaves the browser. Close the tab and nothing was sent anywhere.',
  },
]

const MARQUEE = [
  'Hand-drawn in Nepal',
  'Self-hosted Devanagari',
  '1080 × 1350 artwork',
  'No account required',
  'Nothing leaves your browser',
  'PNG · PDF · Print',
]

const HERO_FACTS = [
  { value: '06', label: 'Original designs' },
  { value: '4:5', label: 'Exact invitation ratio' },
  { value: 'EN · ने', label: 'Bilingual setting' },
]

export default function Home({ onStart, onOpenDesigner, isDirty }) {
  return (
    <div className="home-page min-h-screen">
      <Navbar onStart={() => onStart()} onHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden border-b border-ink/10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-[-8rem] select-none font-deva text-[30rem] leading-none text-burgundy/[0.035] sm:text-[36rem]"
        >
          विवाह
        </span>

        <div className="relative mx-auto grid max-w-[1400px] gap-16 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:pb-28 lg:pt-20">
          <div className="min-w-0">
            <motion.p
              initial="hidden"
              animate="show"
              custom={0.05}
              variants={fadeUp}
              className="eyebrow"
            >
              Est. Kathmandu · Invitation atelier
            </motion.p>

            <motion.h1
              initial="hidden"
              animate="show"
              custom={0.12}
              variants={fadeUp}
              className="mt-7 max-w-[13ch] font-display text-[3.05rem] font-normal leading-[0.96] tracking-[-0.02em] text-ink sm:text-[4.2rem] lg:text-[4.6rem] xl:text-[5.1rem]"
            >
              Your wedding story,
              <span className="mt-2 block italic text-burgundy">beautifully invited.</span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              custom={0.2}
              variants={fadeUp}
              className="mt-8 max-w-[34rem] font-serif text-[1.18rem] leading-[1.7] text-ink/65 sm:text-[1.28rem]"
            >
              Hand-drawn Nepali artwork, real Devanagari typography, and a live 4:5 canvas
              you can export in seconds. A quieter kind of invitation studio, made for
              weddings that feel like home.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              custom={0.28}
              variants={fadeUp}
              className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6"
            >
              <button type="button" onClick={() => onStart()} className="btn-primary group w-full sm:w-auto">
                {isDirty ? 'Continue your invitation' : 'Begin your invitation'}
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <a href="#designs" className="rule-link">
                View the collection
                <span aria-hidden="true">↓</span>
              </a>
            </motion.div>

            <motion.dl
              initial="hidden"
              animate="show"
              custom={0.38}
              variants={fadeUp}
              className="mt-12 grid max-w-[30rem] grid-cols-3 divide-x divide-ink/10 border-y border-ink/10"
            >
              {HERO_FACTS.map((fact) => (
                <div key={fact.label} className="px-4 py-4 first:pl-0 last:pr-0">
                  <dt className="sr-only">{fact.label}</dt>
                  <dd>
                    <span className="block font-display text-[1.55rem] leading-none text-burgundy">
                      {fact.value}
                    </span>
                    <span className="mt-2 block text-[0.62rem] font-semibold uppercase leading-snug tracking-[0.14em] text-ink/45">
                      {fact.label}
                    </span>
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Showcase plate */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.22, ease: EASE }}
            className="relative mx-auto w-full min-w-0 max-w-[380px] sm:max-w-[430px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-5 -top-5 bottom-16 right-12 border border-gold/45"
            />
            <div className="plate-frame relative overflow-hidden p-3">
              <ScaledCanvas
                className="aspect-[4/5] w-full"
                ariaLabel="Marigold and chibi wedding invitation sample"
              >
                <InvitationPreview templateId="marigold" data={SAMPLE_INVITATION} language="ne" />
              </ScaledCanvas>
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-ink/15 pt-3">
              <span className="font-roman text-[0.58rem] uppercase tracking-[0.24em] text-burgundy/60">
                Plate 01
              </span>
              <span className="font-display text-[0.98rem] text-ink/75">Marigold &amp; Chibi</span>
              <span className="font-deva text-[0.72rem] text-ink/40">नेपाली</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------------- Marquee strip ---------------- */}
      <div className="overflow-hidden border-b border-ink/10 bg-[#EFE8DA] py-3.5">
        <div className="marquee-track flex w-max items-center">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex items-center"
              aria-hidden={copy === 1 ? 'true' : undefined}
            >
              {MARQUEE.map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center">
                  <span className="px-7 font-roman text-[0.62rem] uppercase tracking-[0.26em] text-ink/50">
                    {item}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-burgundy/30" aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <TemplateGallery onSelect={onOpenDesigner} />

      {/* ---------------- Process ---------------- */}
      <section id="how-it-works" className="scroll-mt-24 border-y border-ink/10 bg-[#F1EADC] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
            <div className="self-start lg:sticky lg:top-28">
              <p className="section-index">02 — Process</p>
              <h2 className="mt-4 max-w-[15ch] text-balance font-display text-[2.4rem] leading-[1.02] tracking-[-0.015em] text-ink sm:text-[3rem]">
                From a blank page to something worth keeping.
              </h2>
              <p className="mt-6 max-w-sm font-serif text-[1.1rem] leading-relaxed text-ink/60">
                Three steps, no accounts, no waiting for a designer to reply.
              </p>
            </div>

            <ol className="border-t border-ink/15">
              {STEPS.map((step, index) => (
                <motion.li
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: index * 0.08, ease: EASE }}
                  className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 border-b border-ink/15 py-8 sm:grid-cols-[auto_1fr_auto] sm:items-start sm:gap-x-8"
                >
                  <span className="font-display text-[2.2rem] leading-none text-burgundy/35">
                    {step.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.6rem] leading-tight text-ink">{step.title}</h3>
                    <p className="mt-2 max-w-xl text-[0.9rem] leading-relaxed text-ink/55">{step.body}</p>
                  </div>
                  <span className="col-start-2 flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-burgundy/70 sm:col-start-3">
                    <step.icon size={16} aria-hidden="true" />
                  </span>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------------- Details / why ---------------- */}
      <section id="why-us" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24">
            <div>
              <p className="section-index">03 — The details</p>
              <h2 className="mt-4 max-w-[16ch] text-balance font-display text-[2.6rem] leading-[0.98] tracking-[-0.02em] text-ink sm:text-[3.4rem]">
                The details are the whole point.
              </h2>
              <p className="mt-7 max-w-md font-serif text-[1.18rem] leading-[1.7] text-ink/60">
                An invitation is the first thing your guests hold. So the work went into
                the things that usually get lost: proportion, language, fonts, and print.
              </p>
              <button type="button" onClick={() => onStart()} className="btn-ghost group mt-8">
                Start with a blank page
                <ArrowRight
                  size={13}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="border-t border-ink/15">
              {FEATURES.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }}
                  className="grid grid-cols-[auto_1fr] gap-x-5 border-b border-ink/15 py-7"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-burgundy/20 text-burgundy/75">
                    <feature.icon size={16} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.35rem] leading-tight text-ink">{feature.title}</h3>
                    <p className="mt-1.5 max-w-lg text-[0.88rem] leading-relaxed text-ink/55">{feature.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Closing ---------------- */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden border border-[#4A101C] bg-[#3A0D17] px-6 py-16 text-[#F3E6CC] sm:px-12 sm:py-20">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 right-2 select-none font-deva text-[13rem] leading-none text-[#F3E6CC]/[0.05] sm:text-[18rem]"
          >
            शुभ
          </span>
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="font-roman text-[0.62rem] uppercase tracking-[0.28em] text-gold/80">
                शुभ विवाह · A new beginning
              </p>
              <h2 className="mt-5 max-w-[18ch] text-balance font-display text-[2.5rem] leading-[1.02] tracking-[-0.015em] text-[#F7ECD6] sm:text-[3.4rem]">
                Begin with your names. We&rsquo;ll take care of the rest.
              </h2>
              <p className="mt-5 max-w-lg font-serif text-[1.12rem] leading-relaxed text-[#F3E6CC]/60">
                Open the studio, choose a plate, and watch the invitation take shape in real
                time. Nothing is uploaded, and nothing hides behind an account.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <button type="button" onClick={() => onStart()} className="btn-gold group">
                {isDirty ? 'Continue designing' : 'Open the studio'}
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <a
                href="#designs"
                className="inline-flex items-center justify-center border border-[#F3E6CC]/25 px-6 py-[0.95rem] font-roman text-[0.72rem] uppercase tracking-[0.18em] text-[#F3E6CC]/85 transition-colors hover:border-[#F3E6CC]/50 hover:text-[#F3E6CC]"
              >
                See all six plates
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer onStart={() => onStart()} onHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
    </div>
  )
}
