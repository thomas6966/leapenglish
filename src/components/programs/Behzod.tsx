import { useState } from 'react'
import { MapPin, Monitor, Send, Star } from 'lucide-react'
import { useApp } from '../../context'
import { BEHZOD_OFFLINE, BEHZOD_ONLINE, BEHZOD_RULES } from '../../data/courses'
import { ui } from '../../data/ui'
import { tgLink } from '../util'

export default function Behzod() {
  const { tr, openEnroll } = useApp()
  const [mode, setMode] = useState<'online' | 'offline'>('online')
  const options = mode === 'online' ? BEHZOD_ONLINE : BEHZOD_OFFLINE
  const program = { uz: 'Behzod Botirov — General English', en: 'Behzod Botirov — General English' }

  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em] text-brand-dark">{tr(ui.behzod.badge)}</p>
          <h3 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">{tr(ui.behzod.title)}</h3>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">{tr(ui.behzod.desc)}</p>
        </div>

        <div className="rounded-3xl bg-forest p-7 text-white">
          <h4 className="font-display text-2xl font-bold text-gold">{tr(ui.behzod.rulesTitle)}</h4>
          <p className="mt-1 text-sm text-white/55">{tr(ui.behzod.rulesSub)}</p>
          <ol className="mt-5 space-y-3">
            {BEHZOD_RULES.map((r, i) => (
              <li key={r.en} className="flex items-center gap-4 rounded-2xl bg-card px-4 py-3 ring-1 ring-card-line">
                <span className="font-display text-2xl font-bold text-brand">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-sm font-medium">
                  {i === 3 ? (
                    <>
                      {tr({ uz: 'Kuniga kamida ', en: 'Dedicate at least ' })}
                      <strong className="text-gold">{tr({ uz: '3 soat', en: '3 hours daily' })}</strong>
                      {tr({ uz: ' ingliz tiliga ajrating', en: ' to English' })}
                    </>
                  ) : (
                    tr(r)
                  )}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-10 rounded-3xl bg-forest p-6 text-white sm:p-8">
        <div role="tablist" className="inline-flex rounded-full bg-card p-1 ring-1 ring-card-line">
          {(
            [
              ['online', Monitor, ui.behzod.online],
              ['offline', MapPin, ui.behzod.offline],
            ] as const
          ).map(([id, Icon, label]) => (
            <button
              key={id}
              role="tab"
              aria-selected={mode === id}
              onClick={() => setMode(id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition ${
                mode === id ? 'bg-brand text-forest' : 'text-white/70 hover:text-white'
              }`}
            >
              <Icon size={16} /> {tr(label)}
            </button>
          ))}
        </div>

        <p className="mt-4 text-sm text-white/60">{tr(mode === 'online' ? ui.behzod.onlineMeta : ui.behzod.offlineMeta)}</p>

        <div className={`mt-6 grid gap-4 ${mode === 'online' ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
          {options.map((o) => (
            <div
              key={o.id}
              className={`relative flex flex-col rounded-2xl p-6 ${
                o.best ? 'bg-gold/10 ring-2 ring-gold' : 'bg-card ring-1 ring-card-line'
              }`}
            >
              {o.best && (
                <span className="absolute -top-3 right-5 inline-flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-[10px] font-extrabold tracking-[0.1em] text-forest">
                  <Star size={11} fill="currentColor" /> {tr(ui.behzod.best)}
                </span>
              )}
              <p className="font-display text-2xl font-bold">{tr(o.label)}</p>
              <p className="text-sm text-white/55">{tr(o.detail)}</p>
              <p className={`mt-4 font-display text-3xl font-bold ${o.best ? 'text-gold' : 'text-brand'}`}>
                {tr(o.price)}
                <span className="ml-1 font-sans text-sm font-medium text-white/50">{tr(ui.behzod.perMonth)}</span>
              </p>
              <button
                onClick={() =>
                  openEnroll({
                    programId: 'behzod',
                    program,
                    plan: {
                      uz: `${mode === 'online' ? 'Online' : 'Offline'}, ${o.label.uz}`,
                      en: `${mode === 'online' ? 'Online' : 'Offline'}, ${o.label.en}`,
                    },
                    price: { uz: `${o.price.uz} / oy`, en: `${o.price.en} / month` },
                    handle: 'eng',
                  })
                }
                className={`mt-6 rounded-full py-3 font-bold transition ${
                  o.best ? 'bg-gold text-forest hover:bg-gold-dark' : 'bg-brand text-forest hover:bg-brand-dark'
                }`}
              >
                {tr(ui.programs.enroll)}
              </button>
            </div>
          ))}
        </div>
      </div>

      <a
        href={tgLink('eng')}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 font-bold text-brand-dark hover:underline"
      >
        <Send size={16} /> {tr(ui.programs.tgDirect)} — @LeapEng
      </a>
    </div>
  )
}
