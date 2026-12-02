import { useEffect, useState, type FormEvent } from 'react'
import { Check, Copy, Send, X } from 'lucide-react'
import { useApp } from '../context'
import { HANDLES } from '../data/courses'
import { ui } from '../data/ui'
import { buildMessage, tgLink } from './util'

export default function EnrollModal() {
  const { enroll, closeEnroll, tr, lang } = useApp()
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [programField, setProgramField] = useState('')

  const programLabel = enroll ? `${tr(enroll.program)} — ${tr(enroll.plan)}` : ''

  useEffect(() => {
    setCopied(false)
    setProgramField(programLabel)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enroll, lang])

  useEffect(() => {
    if (!enroll) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeEnroll()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [enroll, closeEnroll])

  if (!enroll) return null

  const handle = HANDLES[enroll.handle]
  const message = buildMessage(enroll, lang)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked — user can still select the text or use the Telegram button */
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const text =
      lang === 'uz'
        ? `Assalomu alaykum! Men ${name}. Aloqa: ${contact}. Dastur: ${programField}. Iltimos, menga qo'ng'iroq qiling / yozing.`
        : `Hello! I'm ${name}. Contact: ${contact}. Program: ${programField}. Please get in touch with me.`
    window.open(tgLink(enroll.handle, text), '_blank', 'noopener,noreferrer')
  }

  const field =
    'w-full rounded-xl border border-white/15 bg-forest px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-brand focus:outline-none'

  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && closeEnroll()}>
      <div role="dialog" aria-modal="true" aria-labelledby="enroll-title" className="pop my-6 w-full max-w-lg rounded-3xl bg-card p-6 text-white ring-1 ring-card-line sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="enroll-title" className="font-display text-2xl font-bold">
            {tr(ui.modal.title)}
          </h2>
          <button onClick={closeEnroll} aria-label={tr(ui.modal.close)} className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="mt-5 rounded-2xl bg-forest p-4 ring-1 ring-card-line">
          <p className="text-[11px] font-bold tracking-[0.12em] text-white/45">{tr(ui.modal.selected).toUpperCase()}</p>
          <p className="mt-1 font-bold">{tr(enroll.program)}</p>
          <p className="text-sm text-white/65">{tr(enroll.plan)}</p>
          <p className="mt-2 font-display text-2xl font-bold text-gold">{tr(enroll.price)}</p>
        </div>

        <label className="mt-5 block text-[11px] font-bold tracking-[0.12em] text-white/45" htmlFor="enroll-msg">
          {tr(ui.modal.msg).toUpperCase()}
        </label>
        <textarea id="enroll-msg" readOnly value={message} rows={3} className={`${field} mt-2 resize-none`} />

        <div className="mt-3 grid grid-cols-2 gap-3">
          <button onClick={copy} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 py-3 text-sm font-bold transition hover:border-gold hover:text-gold">
            {copied ? <Check size={16} /> : <Copy size={16} />} {tr(copied ? ui.modal.copied : ui.modal.copy)}
          </button>
          <a
            href={tgLink(enroll.handle, message)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand py-3 text-sm font-bold text-forest transition hover:bg-brand-dark"
          >
            <Send size={16} /> {handle.handle}
          </a>
        </div>

        <div className="my-6 flex items-center gap-3 text-xs text-white/40">
          <span className="h-px flex-1 bg-card-line" />
          {tr(ui.modal.divider)}
          <span className="h-px flex-1 bg-card-line" />
        </div>

        <form onSubmit={submit} className="space-y-3">
          <div>
            <label htmlFor="cb-name" className="mb-1 block text-xs font-semibold text-white/60">{tr(ui.modal.name)}</label>
            <input id="cb-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder={tr(ui.modal.namePh)} className={field} />
          </div>
          <div>
            <label htmlFor="cb-contact" className="mb-1 block text-xs font-semibold text-white/60">{tr(ui.modal.contact)}</label>
            <input id="cb-contact" required value={contact} onChange={(e) => setContact(e.target.value)} placeholder={tr(ui.modal.contactPh)} className={field} />
          </div>
          <div>
            <label htmlFor="cb-program" className="mb-1 block text-xs font-semibold text-white/60">{tr(ui.modal.program)}</label>
            <input id="cb-program" value={programField} onChange={(e) => setProgramField(e.target.value)} className={field} />
          </div>
          <button type="submit" className="w-full rounded-full bg-gold py-3.5 font-bold text-forest transition hover:bg-gold-dark">
            {tr(ui.modal.send)}
          </button>
          <p className="text-xs leading-snug text-white/40">{tr(ui.modal.sendNote)}</p>
        </form>
      </div>
    </div>
  )
}
