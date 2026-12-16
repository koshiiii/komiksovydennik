<script setup lang="ts">
import { computed, ref } from 'vue'
import { navLinks } from '@/data/navigation'
import ComicCover from './ComicCover.vue'
import { useComicsStore } from '@/stores/comics'
import { useSettingsStore } from '@/stores/settings'

const menuOpen = ref(false)
const searchOpen = ref(false)
const settings = useSettingsStore()

const comicsStore = useComicsStore()
const query = ref('')

const results = computed(() => {
  const text = query.value.trim().toLowerCase()
  if (!text) return []
  return comicsStore.comics
    .filter(
      (comic) =>
        comic.title.toLowerCase().includes(text) || comic.authors.toLowerCase().includes(text),
    )
    .slice(0, 6)
})

function openSearch() {
  query.value = ''
  searchOpen.value = true
}
</script>

<template>
  <header class="app-header kd-container">
    <RouterLink to="/" class="app-header__logo" aria-label="Komiksový denník – domov">
      <svg class="app-header__mark" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M4 6h32v22H18l-8 8v-8H4z" fill="currentColor" />
        <path d="M11 13h18M11 19h12" stroke="#ffd23f" stroke-width="3" stroke-linecap="round" />
      </svg>
      <span class="app-header__wordmark">
        <span>Komiksový</span>
        <span>denník</span>
      </span>
    </RouterLink>

    <nav
      class="app-header__nav"
      :class="{ 'app-header__nav--open': menuOpen }"
      aria-label="Hlavná navigácia"
    >
      <RouterLink
        v-for="link in navLinks"
        :key="link.to"
        :to="link.to"
        class="app-header__link"
        @click="menuOpen = false"
      >
        {{ link.label }}
      </RouterLink>
    </nav>

    <div class="app-header__actions">
      <v-btn
        :icon="settings.theme === 'dark' ? 'mdi-white-balance-sunny' : 'mdi-weather-night'"
        variant="text"
        density="comfortable"
        :aria-label="settings.theme === 'dark' ? 'Zapnúť svetlý režim' : 'Zapnúť tmavý režim'"
        @click="settings.toggleTheme()"
      />
      <v-btn
        icon="mdi-magnify"
        variant="text"
        density="comfortable"
        aria-label="Hľadať"
        @click="openSearch"
      />
      <v-btn
        class="app-header__burger"
        :icon="menuOpen ? 'mdi-close' : 'mdi-menu'"
        variant="text"
        density="comfortable"
        :aria-expanded="menuOpen"
        aria-label="Menu"
        @click="menuOpen = !menuOpen"
      />
    </div>

    <v-dialog v-model="searchOpen" max-width="560">
      <v-card rounded="0" class="search-dialog">
        <v-text-field
          v-model="query"
          label="Hľadať komiks alebo autora"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          rounded="0"
          hide-details
          autofocus
        />

        <ul v-if="results.length" class="search-dialog__results">
          <li v-for="comic in results" :key="comic.id">
            <RouterLink
              :to="`/komiks/${comic.id}`"
              class="search-dialog__item"
              @click="searchOpen = false"
            >
              <span class="search-dialog__cover">
                <ComicCover :comic="comic" size="sm" />
              </span>
              <span>
                <span class="search-dialog__title">{{ comic.title }}</span>
                <span class="search-dialog__authors">{{ comic.authors }}</span>
              </span>
            </RouterLink>
          </li>
        </ul>
        <p v-else-if="query.trim()" class="search-dialog__empty">Nič sa nenašlo.</p>
      </v-card>
    </v-dialog>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  gap: 40px;
  min-height: 66px;
  background: var(--kd-white);
  position: relative;
}

.app-header__logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--kd-black);
}

.app-header__mark {
  width: 38px;
  height: 38px;
}

.app-header__wordmark {
  display: flex;
  flex-direction: column;
  font: 22px/0.9 var(--kd-font-comic);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.app-header__nav {
  display: flex;
  flex-grow: 1;
  gap: 8px;
}

.app-header__link {
  padding: 10px 14px;
  font: 500 15px var(--kd-font-heading);
  letter-spacing: 1.2px;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--kd-text-soft);
  border-bottom: 3px solid transparent;
}

.app-header__link:hover {
  color: var(--kd-black);
}

.app-header__link.router-link-exact-active {
  color: var(--kd-black);
  border-bottom-color: var(--kd-accent);
}

.app-header__actions {
  display: flex;
  margin-left: auto;
}

.app-header__burger {
  display: none;
}

@media (max-width: 900px) {
  .app-header {
    gap: 16px;
  }

  .app-header__burger {
    display: inline-flex;
  }

  .app-header__nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 10;
    flex-direction: column;
    gap: 0;
    padding: 8px 16px 16px;
    background: var(--kd-white);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
  }

  .app-header__nav--open {
    display: flex;
  }
}

.search-dialog {
  padding: 16px;
}

.search-dialog__results {
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
}

.search-dialog__item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 8px;
  text-decoration: none;
  color: var(--kd-black);
}

.search-dialog__item:hover {
  background: var(--kd-gray-50);
}

.search-dialog__cover {
  width: 44px;
  flex-shrink: 0;
}

.search-dialog__cover :deep(.comic-cover__top),
.search-dialog__cover :deep(.comic-cover__title) {
  display: none;
}

.search-dialog__title {
  display: block;
  font: 700 15px var(--kd-font-heading);
  text-transform: uppercase;
}

.search-dialog__authors {
  display: block;
  font-size: 13px;
  color: var(--kd-gray-500);
}

.search-dialog__empty {
  margin: 16px 0 4px;
  color: var(--kd-gray-500);
}
</style>
