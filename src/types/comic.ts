// Dátové typy aplikácie na jednom mieste

export type ReadingStatus = 'citam' | 'precitane' | 'chcem-citat' | 'odlozene'

export interface Comic {
  id: string
  title: string
  authors: string
  publisher: string
  year: number
  totalIssues: number
  readIssues: number
  unit: 'čísel' | 'zväzkov'
  status: ReadingStatus
  rating: number
  /** farba vygenerovanej obálky */
  color: string
  /** farba textu na obálke */
  ink: string
  /** voliteľný odkaz na skutočnú obálku */
  coverUrl?: string
  tagline: string
}

// Údaje, ktoré používateľ vyplní vo formulári (zvyšok doplní store)
export type ComicFormData = Omit<Comic, 'id' | 'readIssues' | 'rating' | 'ink'>

export interface DiaryEntry {
  id: string
  comicId: string
  title: string
  date: string
  note: string
}

export const STATUS_LABELS: Record<ReadingStatus, string> = {
  citam: 'Čítam',
  precitane: 'Prečítané',
  'chcem-citat': 'Chcem čítať',
  odlozene: 'Odložené',
}
