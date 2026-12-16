export interface NavLink {
  to: string
  label: string
}

export const navLinks: NavLink[] = [
  { to: '/', label: 'Prehľad' },
  { to: '/kniznica', label: 'Knižnica' },
  { to: '/dennik', label: 'Denník' },
  { to: '/statistiky', label: 'Štatistiky' },
  { to: '/chcem-citat', label: 'Chcem čítať' },
]
