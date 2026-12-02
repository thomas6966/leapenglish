import { useApp } from '../context'
import { ui } from '../data/ui'
import type { ProgramId } from '../data/courses'
import LeapHub from './programs/LeapHub'
import Behzod from './programs/Behzod'
import Shakhlo from './programs/Shakhlo'

export default function Programs() {
  const { tr, active, setActive, goal } = useApp()

  const tabs: { id: ProgramId; label: string }[] = [
    { id: 'hub', label: tr(ui.programs.tabHub) },
    { id: 'behzod', label: tr(ui.programs.tabBehzod) },
    { id: 'shakhlo', label: tr(ui.programs.tabShakhlo) },
  ]

  return (
    <section id="programs" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-[11px] font-bold tracking-[0.16em] text-brand-dark">{tr(ui.programs.eyebrow)}</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-5xl">{tr(ui.programs.title)}</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">{tr(ui.programs.sub)}</p>

        <div role="tablist" className="mt-10 flex flex-wrap gap-2">
          {tabs.map((t) => {
            const on = active === t.id
            return (
              <button
                key={t.id}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={on}
                aria-controls={`panel-${t.id}`}
                onClick={() => setActive(t.id)}
                className={`relative rounded-full px-6 py-3 text-sm font-bold transition ${
                  on ? 'bg-brand text-forest shadow-lg shadow-brand/25' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-brand'
                }`}
              >
                {t.label}
                {goal === t.id && (
                  <span
                    className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-paper bg-gold"
                    title={tr(ui.finder.match)}
                  />
                )}
              </button>
            )
          })}
        </div>

        <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} className="pop mt-8" key={active}>
          {active === 'hub' && <LeapHub />}
          {active === 'behzod' && <Behzod />}
          {active === 'shakhlo' && <Shakhlo />}
        </div>
      </div>
    </section>
  )
}
