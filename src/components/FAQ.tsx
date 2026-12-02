import { useState } from 'react'
import { ChevronDown, Send } from 'lucide-react'
import { useApp } from '../context'
import { FAQ as ITEMS } from '../data/courses'
import { ui } from '../data/ui'
import { tgLink } from './util'

export default function FAQ() {
  const { tr } = useApp()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-[11px] font-bold tracking-[0.16em] text-brand-dark">{tr(ui.faq.eyebrow)}</p>
        <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">{tr(ui.faq.title)}</h2>

        <div className="mt-10 divide-y divide-slate-200 rounded-3xl bg-white ring-1 ring-slate-200">
          {ITEMS.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q.en}>
                <h3>
                  <button
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-bold"
                  >
                    {tr(item.q)}
                    <ChevronDown className={`shrink-0 text-brand-dark transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  hidden={!isOpen}
                  className="px-6 pb-6 leading-relaxed text-slate-600"
                >
                  {tr(item.a)}
                </div>
              </div>
            )
          })}
        </div>

        <p className="mt-8 text-center text-slate-600">
          {tr(ui.faq.more)}{' '}
          <a href={tgLink('support')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-bold text-brand-dark hover:underline">
            <Send size={14} /> {tr(ui.faq.ask)}
          </a>
        </p>
      </div>
    </section>
  )
}
