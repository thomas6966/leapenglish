import { HANDLES, type EnrollTarget, type HandleKey, type Lang } from '../data/courses'

export const tgLink = (key: HandleKey, text?: string) =>
  text ? `${HANDLES[key].url}?text=${encodeURIComponent(text)}` : HANDLES[key].url

export function buildMessage(t: EnrollTarget, lang: Lang): string {
  return lang === 'uz'
    ? `Assalomu alaykum! Men "${t.program.uz} — ${t.plan.uz}" (${t.price.uz}) bo'yicha yozilmoqchiman. Iltimos, batafsil ma'lumot bering.`
    : `Hello! I'd like to enroll in "${t.program.en} — ${t.plan.en}" (${t.price.en}). Could you share more details?`
}

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
