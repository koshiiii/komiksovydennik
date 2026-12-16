<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ComicCover from '@/components/ComicCover.vue'
import ReadingProgress from '@/components/ReadingProgress.vue'
import StarRating from '@/components/StarRating.vue'
import IssueGrid from '@/components/IssueGrid.vue'
import DiaryCard from '@/components/DiaryCard.vue'
import FilterTabs from '@/components/FilterTabs.vue'
import { STATUS_LABELS } from '@/data/comics'
import { useComicsStore } from '@/stores/comics'
import { useDiaryStore } from '@/stores/diary'

const route = useRoute()
const comicsStore = useComicsStore()
const diaryStore = useDiaryStore()

const comic = computed(() => comicsStore.findById(String(route.params.id)))
const entries = computed(() => diaryStore.entriesForComic(String(route.params.id)))

// Zatiaľ len lokálny stav pre dizajn – neskôr sa presunie do Pinia store
const rating = ref(0)
const status = ref('')

watch(
  comic,
  (value) => {
    rating.value = value?.rating ?? 0
    status.value = value?.status ?? ''
  },
  { immediate: true },
)

const statusTabs = Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label }))
</script>

<template>
  <div class="detail kd-container">
    <RouterLink to="/kniznica" class="detail__back">
      <v-icon icon="mdi-chevron-left" size="20" />
      Späť do knižnice
    </RouterLink>

    <div v-if="comic" class="detail__layout">
      <aside class="detail__aside">
        <ComicCover :comic="comic" size="lg" />
        <v-btn
          block
          color="#e3262f"
          rounded="0"
          size="x-large"
          prepend-icon="mdi-plus"
          class="detail__btn"
        >
          Prečítal som ďalšie číslo
        </v-btn>
        <div class="detail__aside-row">
          <v-btn variant="outlined" rounded="0" prepend-icon="mdi-pencil">Upraviť</v-btn>
          <v-btn variant="outlined" rounded="0" prepend-icon="mdi-delete-outline">Odstrániť</v-btn>
        </div>
      </aside>

      <div class="detail__main">
        <p class="detail__meta">{{ comic.publisher }} · {{ comic.year }}</p>
        <h1 class="detail__title">{{ comic.title }}</h1>
        <p class="detail__authors">{{ comic.authors }}</p>
        <p class="detail__tagline">{{ comic.tagline }}</p>

        <div class="detail__controls">
          <FilterTabs
            v-model="status"
            :tabs="statusTabs"
            label="Stav čítania"
            class="detail__status"
          />
          <StarRating v-model="rating" />
        </div>

        <section class="detail__box">
          <ReadingProgress :read="comic.readIssues" :total="comic.totalIssues" :unit="comic.unit" />
          <p class="detail__bookmark">
            Záložka: ďalšie na rade je
            <strong>
              {{ Math.min(comic.readIssues + 1, comic.totalIssues) }}.
              {{ comic.unit === 'čísel' ? 'číslo' : 'zväzok' }}
            </strong>
          </p>
        </section>

        <section class="detail__section">
          <h2 class="detail__heading">{{ comic.unit === 'čísel' ? 'Čísla' : 'Zväzky' }}</h2>
          <IssueGrid :total="comic.totalIssues" :read="comic.readIssues" />
        </section>

        <section class="detail__section">
          <h2 class="detail__heading">Z denníka</h2>
          <div v-if="entries.length" class="detail__entries">
            <DiaryCard v-for="entry in entries" :key="entry.id" :entry="entry" />
          </div>
          <p v-else class="detail__empty">K tomuto komiksu zatiaľ nemáš žiadny záznam.</p>
        </section>
      </div>
    </div>

    <div v-else class="detail__missing">
      <h1 class="detail__title">Komiks sa nenašiel</h1>
      <v-btn to="/kniznica" color="#111" rounded="0">Späť do knižnice</v-btn>
    </div>
  </div>
</template>

<style scoped>
.detail {
  padding-top: 20px;
  padding-bottom: 64px;
}

.detail__back {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 44px;
  font: 700 13px var(--kd-font-heading);
  letter-spacing: 1.2px;
  text-transform: uppercase;
  text-decoration: none;
  color: #333;
}

.detail__layout {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
  margin-top: 16px;
}

.detail__aside {
  align-self: flex-start;
  flex: 1 1 280px;
  max-width: 320px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.detail__btn {
  flex: none;
  font-family: var(--kd-font-heading);
  letter-spacing: 1px;
  font-weight: 700;
}

.detail__aside-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.detail__main {
  flex: 999 1 520px;
  min-width: 0;
}

.detail__meta {
  margin: 0;
  font: 700 13px var(--kd-font-heading);
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--kd-accent);
}

.detail__title {
  margin: 6px 0 0;
  font: 400 76px/0.95 var(--kd-font-comic);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.detail__authors {
  margin: 10px 0 0;
  font-size: 16px;
  color: #444;
}

.detail__tagline {
  margin: 16px 0 0;
  font: 700 18px/1.4 var(--kd-font-heading);
  text-transform: uppercase;
}

.detail__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 24px;
  margin-top: 24px;
}

.detail__status :deep(.filter-tabs__tab) {
  padding: 6px 16px;
}

.detail__controls :deep(.filter-tabs) {
  padding: 0;
  justify-content: flex-start;
}

.detail__box {
  margin-top: 24px;
  padding: 24px;
  background: var(--kd-gray-50);
}

.detail__bookmark {
  margin: 14px 0 0;
  font-size: 15px;
  color: #444;
}

.detail__section {
  margin-top: 40px;
}

.detail__heading {
  margin: 0 0 16px;
  font: 800 28px var(--kd-font-heading);
}

.detail__entries {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 18px;
}

.detail__empty {
  color: var(--kd-gray-500);
}

.detail__missing {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  padding: 48px 0;
}
</style>
