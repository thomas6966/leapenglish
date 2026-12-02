import { Check, Send, ShieldCheck, Sparkles } from 'lucide-react'
import { useApp } from '../../context'
import { HUB_TIERS, HUB_TRIAL_PRICE, uzs } from '../../data/courses'
import { ui } from '../../data/ui'
import { tgLink } from '../util'

export default function LeapHub() {
  const { tr, openEnroll } = useApp()
  const program = { uz: 'Leap Hub', en: 'Leap Hub' }

  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-end">
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em] text-brand-dark">{tr(ui.hub.badge)}</p>
          <h3 className="mt-2 font-display text-4xl font-bold sm:text-5xl">{tr(ui.hub.title)}</h3>
        </div>
        <div>
          <p className="text-lg leading-relaxed text-slate-600">{tr(ui.hub.desc)}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {ui.hub.chips.map((c) => (
              <li key={c.en} className="rounded-full bg-forest px-4 py-1.5 text-xs font-bold text-brand">
                {tr(c)}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:items-stretch">
        {HUB_TIERS.map((t) => (
          <article
            key={t.id}
            className={`relative flex flex-col rounded-3xl p-7 text-white ${
              t.recommended
                ? 'bg-forest ring-2 ring-gold shadow-2xl shadow-gold/10 lg:-my-3 lg:py-10'
                : 'bg-card ring-1 ring-card-line'
            }`}
          >
            {t.recommended && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-4 py-1.5 text-[11px] font-extrabold tracking-[0.12em] text-forest">
                {tr(ui.hub.recommended)}
              </span>
            )}
            <h4 className="font-display text-2xl font-bold">{t.name}</h4>
            <p className="text-sm text-white/55">{tr(t.access)}</p>
            <p className={`mt-5 font-display text-4xl font-bold ${t.recommended ? 'text-gold' : 'text-brand'}`}>
              {tr(uzs(t.price))}
            </p>
            {t.callout && (
              <p className="mt-3 rounded-xl bg-gold/15 px-3 py-2 text-xs font-semibold leading-snug text-gold">{tr(t.callout)}</p>
            )}
            <ul className="mt-6 flex-1 space-y-3">
              {t.features.map((f) => (
                <li key={f.en} className="flex gap-3 text-sm text-white/85">
                  <Check size={17} className="mt-0.5 shrink-0 text-brand" />
                  {tr(f)}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-center gap-2 text-xs text-white/50">
              <ShieldCheck size={15} className="text-gold" /> {t.guarantee}
              {tr(ui.hub.guarantee)}
            </p>
            <button
              onClick={() =>
                openEnroll({
                  programId: 'hub',
                  program,
                  plan: { uz: `${t.name} (${t.access.uz})`, en: `${t.name} (${t.access.en})` },
                  price: uzs(t.price),
                  handle: 'support',
                })
              }
              className={`mt-5 w-full rounded-full py-3.5 font-bold transition ${
                t.recommended ? 'bg-gold text-forest hover:bg-gold-dark' : 'bg-brand text-forest hover:bg-brand-dark'
              }`}
            >
              {tr(ui.programs.enroll)}
            </button>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border-2 border-dashed border-gold-dark/60 bg-gold/15 p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-start gap-4">
          <Sparkles className="mt-1 shrink-0 text-gold-dark" />
          <div>
            <p className="font-display text-xl font-bold">{tr(ui.hub.trialTitle)}</p>
            <p className="text-slate-700">{tr(ui.hub.trialText)}</p>
          </div>
        </div>
        <button
          onClick={() =>
            openEnroll({
              programId: 'hub',
              program,
              plan: ui.hub.trialPlan,
              price: uzs(HUB_TRIAL_PRICE),
              handle: 'support',
            })
          }
          className="shrink-0 rounded-full bg-forest px-6 py-3 font-bold text-gold transition hover:bg-card"
        >
          {tr(ui.hub.trialCta)}
        </button>
      </div>

      <a
        href={tgLink('support')}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 font-bold text-brand-dark hover:underline"
      >
        <Send size={16} /> {tr(ui.programs.tgDirect)} — @LeapSupport
      </a>
    </div>
  )
}
