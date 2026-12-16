# Komiksový denník

Zápočtový projekt z predmetu **Frontendové technológie** (UKF) – osobná knižnica komiksov so stavom čítania a hodnotením.

Technológie: Vue 3 (Composition API, `<script setup>`), TypeScript, Vue Router, Pinia (+ pinia-plugin-persistedstate), Vuetify, Vite.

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

Deploy na GitHub Pages prebieha automaticky cez GitHub Actions (`.github/workflows/deploy.yml`) po pushnutí do vetvy `main`.
