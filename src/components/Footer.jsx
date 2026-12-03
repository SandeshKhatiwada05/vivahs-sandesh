import BrandMark from './BrandMark'

export default function Footer({ onStart, onHome }) {
  return (
    <footer className="border-t border-ink/10 bg-[#EFE8DA]">
      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr] md:gap-14">
          <div>
            <button type="button" onClick={onHome} className="flex items-center gap-3 text-left">
              <BrandMark size={40} />
              <span>
                <span className="block font-roman text-[1.05rem] tracking-[0.06em] text-burgundy">
                  Vivah&rsquo;s Sandesh
                </span>
                <span className="mt-1 block text-[0.56rem] font-medium uppercase tracking-[0.28em] text-ink/40">
                  Wedding stationery · Kathmandu
                </span>
              </span>
            </button>
            <p className="mt-6 max-w-sm text-pretty font-serif text-[1.05rem] leading-relaxed text-ink/60">
              A quiet studio for Nepali wedding invitations. Hand-drawn artwork, real
              Devanagari and English typography, and a preview that is exactly what you print.
            </p>
          </div>

          <div>
            <p className="font-roman text-[0.6rem] uppercase tracking-[0.26em] text-burgundy/60">Explore</p>
            <ul className="mt-5 space-y-3 text-[0.86rem] text-ink/60">
              <li>
                <a href="#designs" className="transition-colors hover:text-burgundy">
                  Invitation designs
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="transition-colors hover:text-burgundy">
                  How it works
                </a>
              </li>
              <li>
                <a href="#why-us" className="transition-colors hover:text-burgundy">
                  The details
                </a>
              </li>
              <li>
                <button type="button" onClick={onStart} className="transition-colors hover:text-burgundy">
                  Open the studio
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-roman text-[0.6rem] uppercase tracking-[0.26em] text-burgundy/60">
              In the box
            </p>
            <ul className="mt-5 space-y-3 text-[0.86rem] text-ink/60">
              <li>Six original 4:5 designs</li>
              <li>PNG, PDF &amp; print-ready export</li>
              <li>Devanagari &amp; English</li>
              <li>Nothing leaves your browser</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink/10 pt-6 text-[0.7rem] text-ink/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Designed &amp; built in Nepal by{' '}
            <a
              href="https://www.instagram.com/sandeshkhatiwadaa/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium tracking-[0.06em] text-burgundy/75 underline decoration-burgundy/25 underline-offset-2 transition-colors hover:text-burgundy hover:decoration-burgundy"
            >
              @sandeshkhatiwadaa
            </a>
          </p>
          <p>© {new Date().getFullYear()} Vivah&rsquo;s Sandesh. Every design is an original.</p>
        </div>
      </div>
    </footer>
  )
}
