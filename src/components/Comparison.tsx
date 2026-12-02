import { useEffect, useRef, useState } from 'react'
import { PiggyBank } from 'lucide-react'
import { useApp } from '../context'
import { CHART_GROUP, CHART_PRIVATE, uzs, type BarRow, type L } from '../data/courses'
import { ui } from '../data/ui'

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, seen] as const
}

function Chart({ title, sub, rows }: { title: L; sub: L; rows: BarRow[] }) {
  const { tr } = useApp()
  const [ref, seen] = useInView<HTMLDivElement>()
  const max = Math.max(...rows.map((r) => r.value))

  return (
    <div ref={ref} className="rounded-3xl bg-card p-6 ring-1 ring-card-line sm:p-8">
      <h3 className="font-display text-2xl font-bold">{tr(title)}</h3>
      <p className="text-sm text-white/50">{tr(sub)}</p>
      <ul className="mt-6 space-y-4">
        {rows.map((r, i) => (
          <li key={`${r.label}-${i}`}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
              <span className={r.highlight ? 'font-bold text-gold' : 'font-semibold text-white/85'}>
                {r.label}
                {r.note && <span className="ml-2 text-xs font-normal text-white/45">{tr(r.note)}</span>}
              </span>
              <span className={`shrink-0 font-bold tabular-nums ${r.highlight ? 'text-gold' : 'text-white/80'}`}>{tr(r.display)}</span>
            </div>
            <div className="h-3.5 overflow-hidden rounded-full bg-white/5" role="img" aria-label={`${r.label}: ${tr(r.display)}`}>
              <div
                className={`bar-fill h-full rounded-full ${
                  r.highlight ? 'bg-gradient-to-r from-gold-dark to-gold' : 'bg-white/25'
                }`}
                style={{ width: seen ? `${(r.value / max) * 100}%` : '0%', transitionDelay: `${i * 80}ms` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Comparison() {
  const { tr, openEnroll } = useApp()
  return (
    <section id="compare" className="bg-forest py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-[11px] font-bold tracking-[0.16em] text-brand">{tr(ui.compare.eyebrow)}</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-5xl">{tr(ui.compare.title)}</h2>
        <p className="mt-4 text-lg text-white/60">{tr(ui.compare.sub)}</p>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Chart title={ui.compare.c1} sub={ui.compare.c1sub} rows={CHART_GROUP} />
          <Chart title={ui.compare.c2} sub={ui.compare.c2sub} rows={CHART_PRIVATE} />
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl bg-gradient-to-r from-gold to-gold-dark p-6 text-forest sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-4">
            <PiggyBank size={36} className="shrink-0" />
            <p className="font-display text-xl font-bold sm:text-2xl">{tr(ui.compare.save)}</p>
          </div>
          <button
            onClick={() =>
              openEnroll({
                programId: 'shakhlo',
                program: { uz: 'Shakhlo Abdullaeva — CEFR tayyorlov', en: 'Shakhlo Abdullaeva — CEFR preparation' },
                plan: { uz: '12 dars × 45 daqiqa', en: '12 lessons × 45 min' },
                price: { uz: `${uzs(800_000).uz} / oy`, en: `${uzs(800_000).en} / month` },
                handle: 'support',
              })
            }
            className="shrink-0 rounded-full bg-forest px-6 py-3 font-bold text-gold transition hover:bg-card"
          >
            {tr(ui.compare.saveCta)}
          </button>
        </div>
      </div>
    </section>
  )
}
