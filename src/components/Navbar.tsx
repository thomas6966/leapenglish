import { useEffect, useState } from 'react'
import { Menu, Send, X } from 'lucide-react'
import { useApp } from '../context'
import { ui } from '../data/ui'
import { tgLink } from './util'
import Logo from './Logo'
import type { ProgramId } from '../data/courses'

export default function Navbar() {
  const { lang, setLang, tr, setActive } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links: { label: string; href: string; program?: ProgramId }[] = [
    { label: tr(ui.nav.programs), href: '#programs' },
    { label: tr(ui.nav.hub), href: '#programs', program: 'hub' },
    { label: tr(ui.nav.individual), href: '#programs', program: 'behzod' },
    { label: tr(ui.nav.compare), href: '#compare' },
    { label: tr(ui.nav.faq), href: '#faq' },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors ${
        scrolled || open ? 'bg-forest/95 backdrop-blur border-b border-card-line' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" aria-label="LEAP English" className="shrink-0">
          <Logo size="sm" />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => l.program && setActive(l.program)}
              className="text-sm font-medium text-white/75 transition hover:text-brand"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex rounded-full border border-white/15 p-0.5 text-xs font-bold" role="group" aria-label="Language">
            {(['uz', 'en'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-3 py-1.5 transition ${
                  lang === l ? 'bg-brand text-forest' : 'text-white/70 hover:text-white'
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <a
            href={tgLink('support')}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-forest transition hover:bg-brand-dark sm:inline-flex"
          >
            <Send size={15} /> {tr(ui.nav.cta)}
          </a>
          <button
            className="rounded-lg p-2 text-white lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={tr(ui.nav.menu)}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-card-line bg-forest px-4 pb-5 pt-2 lg:hidden" aria-label="Mobile">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => {
                if (l.program) setActive(l.program)
                setOpen(false)
              }}
              className="block border-b border-card-line py-3 text-base font-medium text-white/85"
            >
              {l.label}
            </a>
          ))}
          <a
            href={tgLink('support')}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 font-bold text-forest"
          >
            <Send size={16} /> {tr(ui.nav.cta)}
          </a>
        </nav>
      )}
    </header>
  )
}
