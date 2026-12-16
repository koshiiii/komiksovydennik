# Komiksový denník

Zápočtový projekt z predmetu **Frontendové technológie** (UKF Nitra) – osobná knižnica komiksov
so stavom čítania, hodnotením a denníkom prečítaných čísel.

Autor: Tomáš Kosorin

## Technológie

- Vue 3 (Composition API, `<script setup>`), TypeScript
- Vue Router (hash history kvôli GitHub Pages)
- Pinia (+ pinia-plugin-persistedstate)
- Vuetify 4 a ikony Material Design Icons
- Vite, ESLint, Oxlint, Prettier

## Podstránky

| Cesta          | Stránka                                                 |
| -------------- | ------------------------------------------------------- |
| `/`            | Prehľad – práve čítané komiksy, filtre, záznamy denníka |
| `/kniznica`    | Knižnica všetkých komiksov                              |
| `/komiks/:id`  | Detail komiksu – pokrok, čísla, hodnotenie              |
| `/dennik`      | Denník čítania                                          |
| `/statistiky`  | Štatistiky čítania                                      |
| `/chcem-citat` | Komiksy, ktoré chcem čítať                              |

## Znovu použiteľné komponenty

`AppHeader`, `AppFooter`, `ComicCover`, `ComicTile`, `HeroCarousel`, `CoverSlider`, `SectionTitle`,
`FilterTabs` (v-model), `DiaryCard`, `ReadingProgress`, `StarRating` (v-model), `IssueGrid` (emit),
`StatCard`.

## Spustenie

```sh
npm install
npm run dev
```

## Ďalšie príkazy

```sh
npm run build   # type-check + produkčný build do dist/
npm run lint    # oxlint + ESLint
npm run format  # Prettier
```

Deploy na GitHub Pages prebieha automaticky cez GitHub Actions (`.github/workflows/deploy.yml`)
po pushnutí do vetvy `main`.
