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
  color: string
  ink: string
  coverUrl?: string
  tagline: string
}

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
