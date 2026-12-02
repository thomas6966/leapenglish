export type Lang = 'uz' | 'en'
export type L = { uz: string; en: string }
export type ProgramId = 'hub' | 'behzod' | 'shakhlo'
export type HandleKey = 'support' | 'eng'

export const HANDLES: Record<HandleKey, { handle: string; url: string }> = {
  support: { handle: '@LeapSupport', url: 'https://t.me/LeapSupport' },
  eng: { handle: '@LeapEng', url: 'https://t.me/LeapEng' },
}

export const SOCIALS = {
  instagram: { handle: '@leapenglish', url: 'https://instagram.com/leapenglish' },
  channel: { handle: '@LeapEnglish', url: 'https://t.me/LeapEnglish' },
  feedback: { handle: '@LeapFeedback', url: 'https://t.me/LeapFeedback' },
}

/** What the enrollment modal needs to know about a clicked offer. */
export interface EnrollTarget {
  programId: ProgramId
  program: L
  plan: L
  price: L
  handle: HandleKey
}

const spaced = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
const commas = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')

export const uzs = (n: number): L => ({ uz: `${spaced(n)} so'm`, en: `${commas(n)} UZS` })
export const usd = (n: number): L => ({ uz: `$${n}`, en: `$${n}` })
export const mln = (x: string): L => ({ uz: `${x.replace('.', ',')} mln`, en: `${x}M` })
export const thousand = (n: number): L => ({ uz: `${n} ming`, en: `${n}K` })

/* ------------------------------ Program A ------------------------------ */

export interface HubTier {
  id: 'base' | 'pro' | 'premium'
  name: string
  access: L
  price: number
  recommended?: boolean
  callout?: L
  guarantee: number
  features: L[]
}

export const HUB_TIERS: HubTier[] = [
  {
    id: 'base',
    name: 'Base',
    access: { uz: '1 yillik kirish', en: '1-year access' },
    price: 799_000,
    guarantee: 3,
    features: [
      { uz: '4 bosqich (Beginner → Intermediate)', en: '4 stages (Beginner → Intermediate)' },
      { uz: 'PDF materiallar', en: 'PDF materials' },
      { uz: 'AI Writing Checker', en: 'AI Writing Checker' },
      { uz: "O'quv qo'llanma (study guide)", en: 'Study guide' },
      { uz: '3 kunlik pulni qaytarish kafolati', en: '3-day money-back guarantee' },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    access: { uz: 'Umrbod kirish', en: 'Lifetime access' },
    price: 990_000,
    recommended: true,
    guarantee: 3,
    callout: {
      uz: "+191 000 so'm evaziga umrbod kirish va 3 ta qo'shimcha material",
      en: '+191,000 UZS for lifetime access and 3 extra materials',
    },
    features: [
      { uz: "Base'dagi hamma narsa", en: 'Everything in Base' },
      { uz: '50 ta Advanced Vocabulary audio', en: '50 Advanced Vocabulary audios' },
      { uz: "13 ta qo'shimcha grammatika darsi", en: '13 extra grammar lessons' },
      { uz: "Mustaqil o'rganish qo'llanmasi (handbook)", en: 'Self-study handbook' },
      { uz: '3 kunlik pulni qaytarish kafolati', en: '3-day money-back guarantee' },
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    access: { uz: 'Umrbod kirish', en: 'Lifetime access' },
    price: 1_490_000,
    guarantee: 14,
    features: [
      { uz: "Pro'dagi hamma narsa", en: 'Everything in Pro' },
      {
        uz: '1 × 60 daqiqalik individual dars — Behzod Botirov bilan',
        en: '1 × 60-min individual lesson with Behzod Botirov',
      },
      { uz: '14 kunlik pulni qaytarish kafolati', en: '14-day money-back guarantee' },
    ],
  },
]

export const HUB_TRIAL_PRICE = 49_000

/* ------------------------------ Program B ------------------------------ */

export interface BehzodOption {
  id: string
  label: L
  detail: L
  price: L
  best?: boolean
}

export const BEHZOD_ONLINE: BehzodOption[] = [
  {
    id: 'on-morning',
    label: { uz: '07:00 – 12:30', en: '07:00 – 12:30' },
    detail: { uz: 'Ertalabki guruh vaqti', en: 'Morning slot' },
    price: uzs(2_500_000),
  },
  {
    id: 'on-day',
    label: { uz: '14:00 – 17:00', en: '14:00 – 17:00' },
    detail: { uz: 'Kunduzgi vaqt', en: 'Afternoon slot' },
    price: uzs(1_500_000),
    best: true,
  },
  {
    id: 'on-evening',
    label: { uz: '19:00 – 22:00', en: '19:00 – 22:00' },
    detail: { uz: 'Kechki vaqt', en: 'Evening slot' },
    price: uzs(2_500_000),
  },
]

export const BEHZOD_OFFLINE: BehzodOption[] = [
  {
    id: 'off-2',
    label: { uz: 'Haftasiga 2 marta', en: '2× per week' },
    detail: { uz: '8 dars / oy • 60 daqiqa', en: '8 lessons / month • 60 min' },
    price: usd(300),
  },
  {
    id: 'off-3',
    label: { uz: 'Haftasiga 3 marta', en: '3× per week' },
    detail: { uz: '12 dars / oy • 60 daqiqa', en: '12 lessons / month • 60 min' },
    price: usd(400),
  },
]

export const BEHZOD_RULES: L[] = [
  { uz: 'Barcha uy vazifalarini bajaring', en: 'Complete all homework' },
  { uz: "Tushunmagan joyda savol bering", en: 'Ask questions when you get stuck' },
  { uz: "Zaif tomonlaringiz haqida halol bo'ling", en: 'Be honest about your weaknesses' },
  { uz: "Kuniga kamida 3 soat ingliz tiliga ajrating", en: 'Dedicate at least 3 hours daily to English' },
]

/* ------------------------------ Program C ------------------------------ */

export const SHAKHLO_BADGES: L[] = [
  { uz: 'IELTS 7.5', en: 'IELTS 7.5' },
  { uz: 'Multilevel 69 (C1)', en: 'Multilevel 69 (C1)' },
  { uz: '5 yil tajriba', en: '5 years of experience' },
  { uz: 'MA (Ingliz tili magistri)', en: 'MA in English' },
]

export interface ShakhloPackage {
  minutes: 45 | 60 | 90
  price: number
  perLesson: L
}

export const SHAKHLO_PACKAGES: ShakhloPackage[] = [
  { minutes: 45, price: 800_000, perLesson: { uz: "~67 ming / dars", en: '~67K / lesson' } },
  { minutes: 60, price: 1_050_000, perLesson: { uz: "~88 ming / dars", en: '~88K / lesson' } },
  { minutes: 90, price: 1_500_000, perLesson: { uz: "~125 ming / dars", en: '~125K / lesson' } },
]

/* ------------------------------ Charts ------------------------------ */

export interface BarRow {
  label: string
  note?: L
  /** value in thousands of so'm — drives bar length */
  value: number
  display: L
  highlight?: boolean
}

const group: L = { uz: 'Guruh 10–15 kishi', en: 'Group of 10–15' }

export const CHART_GROUP: BarRow[] = [
  { label: 'International', note: group, value: 1140, display: mln('1.14') },
  { label: 'Cambridge', note: group, value: 1140, display: mln('1.14') },
  { label: 'Thomson', note: group, value: 890, display: thousand(890) },
  { label: 'Registon', note: group, value: 845, display: thousand(845) },
  {
    label: 'LEAP English — Shakhlo',
    note: { uz: 'SHAXSIY / 1-on-1 • 45 daqiqa', en: 'PRIVATE / 1-on-1 • 45 min' },
    value: 800,
    display: thousand(800),
    highlight: true,
  },
  { label: 'Result', note: group, value: 765, display: thousand(765) },
  { label: 'Everest', note: group, value: 600, display: thousand(600) },
]

export const CHART_PRIVATE: BarRow[] = [
  { label: 'Thomson', value: 3500, display: mln('3.5') },
  { label: 'International', value: 3480, display: mln('3.48') },
  { label: 'Cambridge', value: 3480, display: mln('3.48') },
  { label: 'Everest', value: 2500, display: mln('2.5') },
  { label: 'Result', value: 2220, display: mln('2.22') },
  {
    label: 'LEAP English (Shakhlo)',
    note: { uz: '90 daqiqa', en: '90 min' },
    value: 1500,
    display: mln('1.5'),
    highlight: true,
  },
  {
    label: 'LEAP English (Shakhlo)',
    note: { uz: '60 daqiqa', en: '60 min' },
    value: 1050,
    display: mln('1.05'),
    highlight: true,
  },
  {
    label: 'LEAP English (Shakhlo)',
    note: { uz: '45 daqiqa', en: '45 min' },
    value: 800,
    display: thousand(800),
    highlight: true,
  },
]

/* ------------------------------ FAQ ------------------------------ */

export const FAQ: { q: L; a: L }[] = [
  {
    q: { uz: "Leap Hub'da jonli o'qituvchi bormi?", en: 'Is there a live teacher in Leap Hub?' },
    a: {
      uz: "Yo'q. Leap Hub — 600+ ta oldindan yozib olingan video darslardan iborat mustaqil kurs. Unda AI Writing Checker bor, lekin jonli o'qituvchi yo'q. Jonli 1-on-1 darslar Behzod Botirov (General English) yoki Shakhlo Abdullaeva (CEFR tayyorlov) bilan o'tadi.",
      en: 'No. Leap Hub is a self-paced course of 600+ pre-recorded video lessons with an AI Writing Checker, but no live teacher. Live 1-on-1 lessons are with Behzod Botirov (General English) or Shakhlo Abdullaeva (CEFR preparation).',
    },
  },
  {
    q: {
      uz: "Behzod Botirov darslariga yozilish uchun qanday talablar bor?",
      en: "What are the requirements for Behzod Botirov's lessons?",
    },
    a: {
      uz: "Kuniga kamida 3 soat mustaqil o'qish va uy vazifalarini qat'iy intizom bilan bajarish. Bu darslar hamma uchun emas — faqat jiddiy o'qishga tayyor o'quvchilar uchun.",
      en: 'At least 3 hours of daily self-study and strict homework discipline. These lessons are not for everyone — only for students ready to work seriously.',
    },
  },
  {
    q: { uz: 'Dars jadvali qanday belgilanadi?', en: 'How is the lesson schedule set?' },
    a: {
      uz: "Dars jadvali o'qituvchi bilan individual kelishiladi.",
      en: 'The schedule is agreed individually with the instructor.',
    },
  },
  {
    q: { uz: 'Pulni qaytarish kafolati bormi?', en: 'Is there a money-back guarantee?' },
    a: {
      uz: "Ha. Leap Hub Base va Pro uchun 3 kun, Premium uchun 14 kun ichida to'lovni qaytarish kafolati mavjud.",
      en: 'Yes. Leap Hub Base and Pro have a 3-day guarantee, and Premium has a 14-day guarantee.',
    },
  },
  {
    q: { uz: 'Offline darslar qayerda bo‘lib o‘tadi?', en: 'Where do offline lessons take place?' },
    a: {
      uz: "Toshkent shahrida, Tinchlik metro bekati yaqinidagi ofisda.",
      en: 'At our office near Tinchlik metro station in Tashkent.',
    },
  },
]
