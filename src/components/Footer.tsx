import { AtSign, MapPin, Send } from 'lucide-react'
import { useApp } from '../context'
import { HANDLES, SOCIALS } from '../data/courses'
import { ui } from '../data/ui'
import Logo from './Logo'

const link = 'inline-flex items-center gap-2 text-white/70 transition hover:text-brand'

export default function Footer() {
  const { tr } = useApp()
  return (
    <footer className="bg-forest pt-16 pb-8 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo size="md" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">{tr(ui.footer.desc)}</p>
          <p className="mt-4 flex items-start gap-2 text-sm text-white/70">
            <MapPin size={16} className="mt-0.5 shrink-0 text-gold" /> {tr(ui.footer.location)}
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-[0.14em] text-gold">{tr(ui.footer.social).toUpperCase()}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={SOCIALS.instagram.url} target="_blank" rel="noreferrer" className={link}>
                <AtSign size={16} /> Instagram {SOCIALS.instagram.handle}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-[0.14em] text-gold">{tr(ui.footer.channels).toUpperCase()}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {[SOCIALS.channel, SOCIALS.feedback].map((s) => (
              <li key={s.handle}>
                <a href={s.url} target="_blank" rel="noreferrer" className={link}>
                  <Send size={16} /> {s.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-[0.14em] text-gold">{tr(ui.footer.support).toUpperCase()}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {Object.values(HANDLES).map((h) => (
              <li key={h.handle}>
                <a href={h.url} target="_blank" rel="noreferrer" className={link}>
                  <Send size={16} /> {h.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-card-line px-4 pt-6 text-xs text-white/40 sm:px-6">
        © {new Date().getFullYear()} LEAP English. {tr(ui.footer.rights)}
      </div>
    </footer>
  )
}
