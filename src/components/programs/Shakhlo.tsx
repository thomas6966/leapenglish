import { Award, Check, Send } from 'lucide-react'
import { useApp } from '../../context'
import { SHAKHLO_BADGES, SHAKHLO_PACKAGES, uzs } from '../../data/courses'
import { ui } from '../../data/ui'
import { tgLink } from '../util'

export default function Shakhlo() {
  const { tr, openEnroll } = useApp()
  const program = { uz: 'Shakhlo Abdullaeva — CEFR tayyorlov', en: 'Shakhlo Abdullaeva — CEFR preparation' }

  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em] text-brand-dark">{tr(ui.shakhlo.badge)}</p>
          <h3 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">{tr(ui.shakhlo.title)}</h3>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">{tr(ui.shakhlo.desc)}</p>
          <ul className="mt-6 space-y-3">
            {ui.shakhlo.hl.map((h) => (
              <li key={h.en} className="flex gap-3 font-medium">
                <Check className="mt-0.5 shrink-0 text-brand-dark" size={20} /> {tr(h)}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-3 self-start">
          {SHAKHLO_BADGES.map((b) => (
            <div key={b.en} className="flex items-center gap-3 rounded-2xl bg-forest p-5 text-white">
              <Award className="shrink-0 text-gold" size={24} />
              <span className="font-bold leading-snug">{tr(b)}</span>
            </div>
          ))}
        </div>
      </div>

      <h4 className="mt-12 font-display text-2xl font-bold">{tr(ui.shakhlo.pkgTitle)}</h4>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {SHAKHLO_PACKAGES.map((p) => {
          const mid = p.minutes === 60
          return (
            <div
              key={p.minutes}
              className={`flex flex-col rounded-3xl p-7 text-white ${mid ? 'bg-forest ring-2 ring-gold' : 'bg-card ring-1 ring-card-line'}`}
            >
              <p className="text-sm text-white/55">{tr(ui.shakhlo.lessons)}</p>
              <p className="font-display text-3xl font-bold">
                × {p.minutes} <span className="text-lg text-white/70">{tr(ui.shakhlo.minutes)}</span>
              </p>
              <p className={`mt-4 font-display text-3xl font-bold ${mid ? 'text-gold' : 'text-brand'}`}>{tr(uzs(p.price))}</p>
              <p className="text-sm text-white/55">{tr(p.perLesson)}</p>
              <button
                onClick={() =>
                  openEnroll({
                    programId: 'shakhlo',
                    program,
                    plan: {
                      uz: `12 dars × ${p.minutes} daqiqa`,
                      en: `12 lessons × ${p.minutes} min`,
                    },
                    price: { uz: `${uzs(p.price).uz} / oy`, en: `${uzs(p.price).en} / month` },
                    handle: 'support',
                  })
                }
                className={`mt-6 rounded-full py-3 font-bold transition ${
                  mid ? 'bg-gold text-forest hover:bg-gold-dark' : 'bg-brand text-forest hover:bg-brand-dark'
                }`}
              >
                {tr(ui.programs.enroll)}
              </button>
            </div>
          )
        })}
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
