import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { EnrollTarget, L, Lang, ProgramId } from './data/courses'

interface AppState {
  lang: Lang
  setLang: (l: Lang) => void
  tr: (x: L) => string
  active: ProgramId
  setActive: (p: ProgramId) => void
  goal: ProgramId | null
  setGoal: (p: ProgramId | null) => void
  enroll: EnrollTarget | null
  openEnroll: (t: EnrollTarget) => void
  closeEnroll: () => void
}

const Ctx = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('leap-lang') : null
    return saved === 'en' ? 'en' : 'uz'
  })
  const [active, setActive] = useState<ProgramId>('hub')
  const [goal, setGoal] = useState<ProgramId | null>(null)
  const [enroll, setEnroll] = useState<EnrollTarget | null>(null)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem('leap-lang', l)
    } catch {
      /* storage unavailable — language still switches for this session */
    }
    document.documentElement.lang = l
  }, [])

  const value = useMemo<AppState>(
    () => ({
      lang,
      setLang,
      tr: (x) => x[lang],
      active,
      setActive,
      goal,
      setGoal,
      enroll,
      openEnroll: setEnroll,
      closeEnroll: () => setEnroll(null),
    }),
    [lang, setLang, active, goal, enroll],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useApp must be used inside AppProvider')
  return v
}
