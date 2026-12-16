// Vzorové dáta pre dizajn stránky.
// Neskôr ich nahradí Pinia store s ukladaním (funkcionalita).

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

export const comics: Comic[] = [
  {
    id: 'invincible',
    title: 'Invincible',
    authors: 'Robert Kirkman, Cory Walker, Ryan Ottley',
    publisher: 'Image',
    year: 2003,
    totalIssues: 144,
    readIssues: 42,
    unit: 'čísel',
    status: 'citam',
    rating: 5,
    color: '#1f5fd6',
    ink: '#ffd23f',
    tagline: 'Syn najsilnejšieho hrdinu na Zemi zisťuje, čo znamená byť hrdinom.',
  },
  {
    id: 'sandman',
    title: 'The Sandman',
    authors: 'Neil Gaiman',
    publisher: 'Vertigo',
    year: 1989,
    totalIssues: 75,
    readIssues: 18,
    unit: 'čísel',
    status: 'citam',
    rating: 4,
    color: '#1c1c22',
    ink: '#e9e4d8',
    tagline: 'Pán snov sa po storočiach väzenia vracia do svojej ríše.',
  },
  {
    id: 'y-the-last-man',
    title: 'Y: The Last Man',
    authors: 'Brian K. Vaughan, Pia Guerra',
    publisher: 'Vertigo',
    year: 2002,
    totalIssues: 60,
    readIssues: 27,
    unit: 'čísel',
    status: 'citam',
    rating: 4,
    color: '#d7262e',
    ink: '#ffffff',
    tagline: 'Posledný muž na Zemi a jeho opica hľadajú odpovede.',
  },
  {
    id: 'watchmen',
    title: 'Watchmen',
    authors: 'Alan Moore, Dave Gibbons',
    publisher: 'DC',
    year: 1986,
    totalIssues: 12,
    readIssues: 12,
    unit: 'čísel',
    status: 'precitane',
    rating: 5,
    color: '#f7c925',
    ink: '#111111',
    tagline: 'Kto stráži strážcov?',
  },
  {
    id: 'long-halloween',
    title: 'The Long Halloween',
    authors: 'Jeph Loeb, Tim Sale',
    publisher: 'DC',
    year: 1996,
    totalIssues: 13,
    readIssues: 13,
    unit: 'čísel',
    status: 'precitane',
    rating: 4,
    color: '#f47a1f',
    ink: '#111111',
    tagline: 'Rok vrážd v Gothame, jeden vrah na každý sviatok.',
  },
  {
    id: 'maus',
    title: 'Maus',
    authors: 'Art Spiegelman',
    publisher: 'Pantheon',
    year: 1986,
    totalIssues: 2,
    readIssues: 2,
    unit: 'zväzkov',
    status: 'precitane',
    rating: 5,
    color: '#e8e4dc',
    ink: '#111111',
    tagline: 'Príbeh otca, ktorý prežil holokaust, rozprávaný synom.',
  },
  {
    id: 'year-one',
    title: 'Batman: Year One',
    authors: 'Frank Miller, David Mazzucchelli',
    publisher: 'DC',
    year: 1987,
    totalIssues: 4,
    readIssues: 4,
    unit: 'čísel',
    status: 'precitane',
    rating: 4,
    color: '#2b3a4a',
    ink: '#f2e6c9',
    tagline: 'Prvý rok Bruca Wayna v maske.',
  },
  {
    id: 'kravens-last-hunt',
    title: "Kraven's Last Hunt",
    authors: 'J. M. DeMatteis, Mike Zeck',
    publisher: 'Marvel',
    year: 1987,
    totalIssues: 6,
    readIssues: 0,
    unit: 'čísel',
    status: 'chcem-citat',
    rating: 0,
    color: '#3f6b2a',
    ink: '#ffffff',
    tagline: 'Kraven sa rozhodne uloviť Spider-Mana raz a navždy.',
  },
  {
    id: 'preacher',
    title: 'Preacher',
    authors: 'Garth Ennis, Steve Dillon',
    publisher: 'Vertigo',
    year: 1995,
    totalIssues: 66,
    readIssues: 0,
    unit: 'čísel',
    status: 'chcem-citat',
    rating: 0,
    color: '#7a2b12',
    ink: '#fde68a',
    tagline: 'Kazateľ s mocou slova hľadá Boha, ktorý ušiel z neba.',
  },
  {
    id: 'kingdom-come',
    title: 'Kingdom Come',
    authors: 'Mark Waid, Alex Ross',
    publisher: 'DC',
    year: 1996,
    totalIssues: 4,
    readIssues: 0,
    unit: 'čísel',
    status: 'chcem-citat',
    rating: 0,
    color: '#5b3b8c',
    ink: '#ffffff',
    tagline: 'Starí hrdinovia sa vracajú do sveta, ktorý ich už nepotrebuje.',
  },
  {
    id: 'hellboy',
    title: 'Hellboy',
    authors: 'Mike Mignola',
    publisher: 'Dark Horse',
    year: 1994,
    totalIssues: 4,
    readIssues: 1,
    unit: 'čísel',
    status: 'odlozene',
    rating: 3,
    color: '#b3261e',
    ink: '#111111',
    tagline: 'Démon, ktorý pracuje pre tú správnu stranu.',
  },
  {
    id: 'born-again',
    title: 'Daredevil: Born Again',
    authors: 'Frank Miller, David Mazzucchelli',
    publisher: 'Marvel',
    year: 1986,
    totalIssues: 7,
    readIssues: 3,
    unit: 'čísel',
    status: 'odlozene',
    rating: 3,
    color: '#8f1d1d',
    ink: '#ffffff',
    tagline: 'Kingpin zistí, kto je Daredevil, a začne ho ničiť.',
  },
]

export const diary: DiaryEntry[] = [
  {
    id: 'd1',
    comicId: 'invincible',
    title: 'Invincible: prečítané čísla 37 – 42',
    date: '16. december 2026',
    note: 'Najlepší oblúk doteraz.',
  },
  {
    id: 'd2',
    comicId: 'y-the-last-man',
    title: 'Y: The Last Man – polovica série za mnou',
    date: '15. december 2026',
    note: 'Prečítané čísla 21 – 27.',
  },
  {
    id: 'd3',
    comicId: 'sandman',
    title: 'The Sandman: začiatok tretieho zväzku',
    date: '13. december 2026',
    note: 'Čísla 17 a 18.',
  },
  {
    id: 'd4',
    comicId: 'watchmen',
    title: 'Watchmen dočítané, hodnotenie 5 hviezdičiek',
    date: '11. december 2026',
    note: 'Posledné tri čísla naraz.',
  },
  {
    id: 'd5',
    comicId: 'invincible',
    title: 'Invincible: čísla 25 – 36 cez víkend',
    date: '12. december 2026',
    note: '',
  },
  {
    id: 'd6',
    comicId: 'kingdom-come',
    title: 'Kingdom Come pridané do zoznamu „Chcem čítať“',
    date: '10. december 2026',
    note: '',
  },
  {
    id: 'd7',
    comicId: 'long-halloween',
    title: 'The Long Halloween dočítané',
    date: '8. december 2026',
    note: '',
  },
  {
    id: 'd8',
    comicId: 'born-again',
    title: 'Daredevil: Born Again odložené po 3. čísle',
    date: '6. december 2026',
    note: '',
  },
]

export function findComic(id: string): Comic | undefined {
  return comics.find((comic) => comic.id === id)
}
