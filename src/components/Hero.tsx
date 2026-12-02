import { ArrowRight, BookOpenCheck, Send, Target, Video } from 'lucide-react'
import { useApp } from '../context'
import { HANDLES, HUB_TIERS, SHAKHLO_PACKAGES, uzs, type HandleKey, type L, type ProgramId } from '../data/courses'
import { ui } from '../data/ui'
import { scrollToId, tgLink } from './util'

const GOALS: {
  id: ProgramId
  icon: typeof Video
  name: L
  from: L
  handle: HandleKey
}[] = [
  { id: 'hub', icon: Video, name: { uz: 'LEAP HUB', en: 'LEAP HUB' }, from: uzs(HUB_TIERS[0].price), handle: 'support' },
  {
    id: 'behzod',
    icon: BookOpenCheck,
    name: { uz: 'Behzod Botirov — General English', en: 'Behzod Botirov — General English' },
    from: uzs(1_500_000),
    handle: 'eng',
  },
  {
    id: 'shakhlo',
    icon: Target,
    name: { uz: 'Shakhlo Abdullaeva — CEFR', en: 'Shakhlo Abdullaeva — CEFR' },
    from: uzs(SHAKHLO_PACKAGES[0].price),
    handle: 'support',
  },
]

export default function Hero() {
  const { tr, goal, setGoal, setActive } = useApp()
  const chosen = GOALS.find((g) => g.id === goal)

  const view = (id: ProgramId) => {
    setActive(id)
    scrollToId('programs')
  }

  return (
    <section id="top" className="relative overflow-hidden bg-forest pt-28 pb-20 text-white sm:pt-36">
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-brand/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-200px] left-[-10%] h-[420px] w-[420px] rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <span className="inline-block rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] text-gold">
            {tr(ui.hero.badge)}
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
            {tr(ui.hero.title1)}
            <span className="italic text-brand">{tr(ui.hero.title2)}</span>
            {tr(ui.hero.title3)}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{tr(ui.hero.sub)}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <button
              onClick={() => scrollToId('programs')}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-bold text-forest transition hover:bg-brand-dark"
            >
              {tr(ui.hero.primary)} <ArrowRight size={18} />
            </button>
            <a
              href={HANDLES.support.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-bold transition hover:border-gold hover:text-gold"
            >
              <Send size={17} /> {tr(ui.hero.secondary)}
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-card-line pt-6">
            {[
              ['600+', ui.hero.stat1],
              ['1-on-1', ui.hero.stat2],
              ['3–14', ui.hero.stat3],
            ].map(([n, label]) => (
              <div key={n as string}>
                <dt className="font-display text-2xl font-bold text-gold">{n as string}</dt>
                <dd className="text-xs text-white/55">{tr(label as L)}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Program Finder */}
        <div className="rounded-3xl border border-card-line bg-card p-6 shadow-2xl shadow-black/40 sm:p-8">
          <p className="text-[11px] font-bold tracking-[0.14em] text-brand">{tr(ui.finder.sub).toUpperCase()}</p>
          <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{tr(ui.finder.title)}</h2>

          <div className="mt-6 space-y-3" role="radiogroup" aria-label={tr(ui.finder.title)}>
            {GOALS.map((g) => {
              const on = goal === g.id
              const Icon = g.icon
              return (
                <button
                  key={g.id}
                  role="radio"
                  aria-checked={on}
                  onClick={() => setGoal(g.id)}
                  className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                    on ? 'border-brand bg-brand/10' : 'border-card-line hover:border-white/30'
                  }`}
                >
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${on ? 'bg-brand text-forest' : 'bg-white/5 text-brand'}`}>
                    <Icon size={20} />
                  </span>
                  <span>
                    <span className="block font-bold">{tr(ui.finder.goals[g.id])}</span>
                    <span className="block text-sm text-white/55">{tr(ui.finder.goalHint[g.id])}</span>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-5 min-h-[132px] rounded-2xl border border-dashed border-card-line p-5" aria-live="polite">
            {chosen ? (
              <div className="pop">
                <p className="text-[11px] font-bold tracking-[0.14em] text-gold">{tr(ui.finder.match).toUpperCase()}</p>
                <p className="mt-1 font-bold">{tr(chosen.name)}</p>
                <p className="text-sm text-white/60">
                  {tr(chosen.from)} {tr(ui.finder.from)}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() => view(chosen.id)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-bold text-forest transition hover:bg-brand-dark"
                  >
                    {tr(ui.finder.view)} <ArrowRight size={15} />
                  </button>
                  <a
                    href={tgLink(chosen.handle)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-sm font-bold transition hover:border-gold hover:text-gold"
                  >
                    <Send size={14} /> {HANDLES[chosen.handle].handle}
                  </a>
                </div>
              </div>
            ) : (
              <p className="text-sm text-white/50">{tr(ui.finder.empty)}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
