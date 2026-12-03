import { useId } from 'react'
import { Check, Feather, LayoutGrid, Palette, RotateCcw } from 'lucide-react'
import { TEMPLATES } from '../data/templates'
import { LANGUAGES } from '../utils/localization'

function Section({ title, index, children }) {
  return (
    <section className="border-b border-ink/10 px-4 py-5 last:border-b-0">
      <div className="mb-4 flex items-baseline gap-3">
        <span className="font-roman text-[0.56rem] tracking-[0.18em] text-burgundy/40">{index}</span>
        <h3 className="font-roman text-[0.62rem] uppercase tracking-[0.2em] text-ink/60">{title}</h3>
        <span className="mb-[3px] h-px flex-1 bg-ink/10" aria-hidden="true" />
      </div>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

function Field({ id, label, value, onChange, placeholder, type = 'text', textarea, rows = 3, inputMode }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div className="field-group">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <Tag
        id={id}
        type={textarea ? undefined : type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={textarea ? rows : undefined}
        inputMode={inputMode}
        className={`form-input ${textarea ? 'resize-y' : ''}`}
      />
    </div>
  )
}

export default function InvitationForm({
  data,
  onChange,
  language,
  onLanguageChange,
  templateId,
  onTemplateChange,
  copy,
  completion,
  filledCount,
  totalFields,
  onReset,
  tab,
  onTabChange,
}) {
  const uid = useId()

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 border-b border-ink/10 px-4 pt-4">
        <div className="flex gap-6">
          {[
            { id: 'content', label: copy.content, icon: Feather },
            { id: 'design', label: copy.design, icon: Palette },
          ].map((item) => {
            const active = tab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`relative flex items-center gap-1.5 pb-2.5 font-roman text-[0.64rem] uppercase tracking-[0.18em] transition-colors ${
                  active ? 'text-burgundy' : 'text-ink/45 hover:text-ink/70'
                }`}
              >
                <item.icon size={12} aria-hidden="true" />
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-px h-px transition-colors ${
                    active ? 'bg-burgundy' : 'bg-transparent'
                  }`}
                  aria-hidden="true"
                />
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-3 py-3">
          <div className="h-[2px] flex-1 overflow-hidden bg-ink/10">
            <div
              className="h-full bg-burgundy transition-all duration-500"
              style={{ width: `${Math.max(completion, filledCount ? 3 : 0)}%` }}
            />
          </div>
          <span className="shrink-0 font-roman text-[0.58rem] tabular-nums tracking-[0.12em] text-ink/45">
            {filledCount} / {totalFields}
          </span>
        </div>
      </div>

      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
        {tab === 'content' ? (
          <>
            <Section index="01" title={copy.couple}>
              <Field
                id={`${uid}-groom`}
                label={copy.groomName}
                value={data.groomName}
                onChange={(value) => onChange('groomName', value)}
                placeholder={copy.groomNamePh}
              />
              <Field
                id={`${uid}-groom-parents`}
                label={copy.groomParents}
                value={data.groomParents}
                onChange={(value) => onChange('groomParents', value)}
                placeholder={copy.parentsPh}
              />
              <Field
                id={`${uid}-bride`}
                label={copy.brideName}
                value={data.brideName}
                onChange={(value) => onChange('brideName', value)}
                placeholder={copy.brideNamePh}
              />
              <Field
                id={`${uid}-bride-parents`}
                label={copy.brideParents}
                value={data.brideParents}
                onChange={(value) => onChange('brideParents', value)}
                placeholder={copy.parentsPh}
              />
            </Section>

            <Section index="02" title={copy.ceremony}>
              <div className="grid grid-cols-2 gap-3">
                <Field
                  id={`${uid}-wedding-date`}
                  label={copy.weddingDate}
                  type="date"
                  value={data.weddingDate}
                  onChange={(value) => onChange('weddingDate', value)}
                />
                <Field
                  id={`${uid}-wedding-time`}
                  label={copy.weddingTime}
                  type="time"
                  value={data.weddingTime}
                  onChange={(value) => onChange('weddingTime', value)}
                />
              </div>
              <Field
                id={`${uid}-wedding-venue`}
                label={copy.weddingVenue}
                value={data.weddingVenue}
                onChange={(value) => onChange('weddingVenue', value)}
                placeholder={copy.venuePh}
              />
              <Field
                id={`${uid}-procession`}
                label={copy.processionTime}
                type="time"
                value={data.processionTime}
                onChange={(value) => onChange('processionTime', value)}
              />
            </Section>

            <Section index="03" title={copy.reception}>
              <div className="grid grid-cols-2 gap-3">
                <Field
                  id={`${uid}-reception-date`}
                  label={copy.receptionDate}
                  type="date"
                  value={data.receptionDate}
                  onChange={(value) => onChange('receptionDate', value)}
                />
                <Field
                  id={`${uid}-reception-time`}
                  label={copy.receptionTime}
                  type="time"
                  value={data.receptionTime}
                  onChange={(value) => onChange('receptionTime', value)}
                />
              </div>
              <Field
                id={`${uid}-reception-venue`}
                label={copy.receptionVenue}
                value={data.receptionVenue}
                onChange={(value) => onChange('receptionVenue', value)}
                placeholder={copy.venuePh}
              />
            </Section>

            <Section index="04" title={copy.words}>
              <Field
                id={`${uid}-blessing`}
                label={copy.sanskritBlessing}
                value={data.sanskritBlessing}
                onChange={(value) => onChange('sanskritBlessing', value)}
                placeholder={copy.blessingPh}
              />
              <Field
                id={`${uid}-message`}
                label={copy.invitationMessage}
                value={data.invitationMessage}
                onChange={(value) => onChange('invitationMessage', value)}
                placeholder={copy.messagePh}
                textarea
                rows={4}
              />
            </Section>

            <Section index="05" title={copy.hosts}>
              <Field
                id={`${uid}-host`}
                label={copy.hostName}
                value={data.hostName}
                onChange={(value) => onChange('hostName', value)}
                placeholder={copy.hostPh}
              />
              <Field
                id={`${uid}-contact`}
                label={copy.contactNumber}
                type="tel"
                inputMode="tel"
                value={data.contactNumber}
                onChange={(value) => onChange('contactNumber', value)}
                placeholder={copy.contactPh}
              />
            </Section>

            <div className="px-4 py-4">
              <p className="border border-dashed border-ink/20 bg-[#F7F1E6] px-3.5 py-3 text-[0.72rem] leading-relaxed text-ink/50">
                {copy.emptyHint}
              </p>
            </div>
          </>
        ) : (
          <div className="px-4 py-5">
            <div className="mb-5 flex items-start gap-2.5">
              <LayoutGrid size={14} className="mt-0.5 shrink-0 text-burgundy/60" aria-hidden="true" />
              <div>
                <p className="font-roman text-[0.64rem] uppercase tracking-[0.16em] text-ink/70">
                  {copy.designTitle}
                </p>
                <p className="mt-1 text-[0.72rem] leading-relaxed text-ink/50">{copy.designHelp}</p>
              </div>
            </div>

            <div className="space-y-2">
              {TEMPLATES.map((template) => {
                const selected = template.id === templateId
                return (
                  <button
                    key={template.id}
                    type="button"
                    onClick={() => onTemplateChange(template.id)}
                    aria-pressed={selected}
                    className={`flex w-full items-center gap-3 rounded-[2px] border p-2.5 text-left transition-all ${
                      selected
                        ? 'border-burgundy/50 bg-burgundy/[0.04]'
                        : 'border-ink/10 bg-white hover:border-burgundy/30'
                    }`}
                  >
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1px] border border-black/5 font-roman text-[0.62rem] tracking-[0.12em]"
                      style={{
                        background: `linear-gradient(135deg, ${template.palette[0]} 0 50%, ${template.palette[1]} 50% 78%, ${template.palette[2]} 78% 100%)`,
                        color: template.id === 'royal' || template.id === 'crimson' ? '#F7E9C9' : '#3A1118',
                      }}
                    >
                      {template.numeral}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.8rem] font-medium text-ink/80">
                        {template.name}
                      </span>
                      <span className="mt-0.5 block truncate text-[0.68rem] text-ink/45">
                        {template.tagline}
                      </span>
                    </span>
                    {selected ? (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-burgundy text-cream">
                        <Check size={11} strokeWidth={3} aria-hidden="true" />
                      </span>
                    ) : null}
                  </button>
                )
              })}
            </div>

            <div className="mt-6 border-t border-ink/10 pt-5">
              <p className="form-label">{copy.language}</p>
              <div className="grid grid-cols-2 gap-2">
                {LANGUAGES.map((item) => {
                  const active = language === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onLanguageChange(item.id)}
                      aria-pressed={active}
                      className={`rounded-[2px] border px-3 py-2 font-roman text-[0.66rem] uppercase tracking-[0.14em] transition-all ${
                        active
                          ? 'border-burgundy bg-burgundy text-cream'
                          : 'border-ink/15 bg-white text-ink/60 hover:border-burgundy/35'
                      }`}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>
              <p className="mt-2 text-[0.68rem] leading-relaxed text-ink/40">
                Language changes the ceremonial labels; your typed names and venues stay untouched.
              </p>
            </div>

            <button
              type="button"
              onClick={onReset}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-burgundy/25 bg-white px-3 py-2.5 font-roman text-[0.64rem] uppercase tracking-[0.16em] text-burgundy transition-colors hover:bg-burgundy-50"
            >
              <RotateCcw size={13} aria-hidden="true" />
              {copy.reset}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
