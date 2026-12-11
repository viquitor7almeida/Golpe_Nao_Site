export interface Scam {
  id: string
  icon: string
  category: string
  title: string
  summary: string
  how: string
  signs: string[]
  actions: string[]
  tip: string
}

export interface QuizOption {
  text: string
  correct: boolean
}

export interface QuizQuestion {
  id: number
  icon: string
  situation: string
  options: QuizOption[]
  explanation: string
}

export interface ChecklistItem {
  id: string
  label: string
  hint?: string
}

export interface GlossaryTerm {
  term: string
  icon: string
  definition: string
}

export interface QuickTip {
  text: string
}
