<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionTitle from '@/components/SectionTitle.vue'
import FilterTabs from '@/components/FilterTabs.vue'
import ComicCover from '@/components/ComicCover.vue'
import ReadingProgress from '@/components/ReadingProgress.vue'
import EmptyState from '@/components/EmptyState.vue'
import { storeToRefs } from 'pinia'
import { STATUS_LABELS } from '@/types/comic'
import { useComicsStore } from '@/stores/comics'

const tabs = [
  { value: 'vsetko', label: 'Všetko' },
  { value: 'citam', label: 'Čítam' },
  { value: 'precitane', label: 'Prečítané' },
  { value: 'chcem-citat', label: 'Chcem čítať' },
  { value: 'odlozene', label: 'Odložené' },
]

const comicsStore = useComicsStore()
const { comics, count, issuesRead } = storeToRefs(comicsStore)

const sortOptions = [
  { value: 'nazov', title: 'Podľa názvu' },
  { value: 'hodnotenie', title: 'Podľa hodnotenia' },
  { value: 'pokrok', title: 'Podľa pokroku' },
]

const activeTab = ref('vsetko')
const search = ref('')
const sortBy = ref('nazov')

const filteredComics = computed(() => {
  const text = search.value.trim().toLowerCase()

  const result = comics.value.filter((comic) => {
    const matchesTab = activeTab.value === 'vsetko' || comic.status === activeTab.value
    const matchesText =
      comic.title.toLowerCase().includes(text) || comic.authors.toLowerCase().includes(text)
    return matchesTab && matchesText
  })

  return result.sort((a, b) => {
    if (sortBy.value === 'hodnotenie') return b.rating - a.rating
    if (sortBy.value === 'pokrok')
      return b.readIssues / b.totalIssues - a.readIssues / a.totalIssues
    return a.title.localeCompare(b.title, 'sk')
  })
})
</script>

<template>
  <div class="library kd-container">
    <SectionTitle
      title="Moja knižnica"
      level="h1"
      :subtitle="`${count} komiksov · ${issuesRead} prečítaných čísel`"
    />

    <div class="library__toolbar">
      <v-text-field
        v-model="search"
        class="library__search"
        label="Hľadať názov alebo autora"
        prepend-inner-icon="mdi-magnify"
        variant="outlined"
        density="comfortable"
        rounded="0"
        hide-details
      />
      <v-select
        v-model="sortBy"
        class="library__sort"
        :items="sortOptions"
        label="Triediť"
        variant="outlined"
        density="comfortable"
        rounded="0"
        hide-details
      />
      <v-btn
        to="/pridat"
        color="primary"
        rounded="0"
        size="large"
        prepend-icon="mdi-plus"
        class="library__add"
      >
        Pridať komiks
      </v-btn>
    </div>

    <FilterTabs v-model="activeTab" :tabs="tabs" label="Stav čítania" />

    <div class="library__grid">
      <RouterLink
        v-for="comic in filteredComics"
        :key="comic.id"
        :to="`/komiks/${comic.id}`"
        class="comic-tile"
      >
        <div class="comic-tile__cover">
          <ComicCover :comic="comic" />
          <span class="comic-tile__status" :class="`comic-tile__status--${comic.status}`">
            {{ STATUS_LABELS[comic.status] }}
          </span>
        </div>
        <h3 class="comic-tile__title">{{ comic.title }}</h3>
        <p class="comic-tile__authors">{{ comic.authors }}</p>
        <ReadingProgress
          :read="comic.readIssues"
          :total="comic.totalIssues"
          :unit="comic.unit"
          compact
        />
        <v-rating
          :model-value="comic.rating"
          readonly
          size="16"
          length="5"
          density="compact"
          color="#c9c9c9"
          active-color="#e3262f"
          empty-icon="mdi-star-outline"
          full-icon="mdi-star"
          :aria-label="`Hodnotenie ${comic.rating} z 5`"
        />
      </RouterLink>
    </div>
    <EmptyState
      v-if="filteredComics.length === 0"
      icon="mdi-magnify"
      title="Nenašiel sa žiadny komiks"
      text="Skús iný text alebo iný filter."
    />
  </div>
</template>

<style scoped>
.library {
  padding-bottom: 64px;
}

.library__toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-bottom: 24px;
}

.library__search {
  flex: 0 1 420px;
}

.library__sort {
  flex: 0 1 220px;
}

.library__add {
  height: 48px !important;
  font-family: var(--kd-font-heading);
  letter-spacing: 1.2px;
  font-weight: 700;
}

.library__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 36px 24px;
}

.comic-tile {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-decoration: none;
  color: var(--kd-black);
}

.comic-tile__cover {
  position: relative;
  margin-bottom: 6px;
  transition: transform 0.15s ease;
}

.comic-tile:hover .comic-tile__cover {
  transform: translateY(-4px);
}

.comic-tile__status {
  position: absolute;
  left: 0;
  top: 40px;
  padding: 4px 10px;
  font: 700 11px var(--kd-font-heading);
  letter-spacing: 1px;
  text-transform: uppercase;
  background: #111111;
  color: #fff;
}

.comic-tile__status--citam {
  background: var(--kd-accent);
}

.comic-tile__status--chcem-citat {
  background: #fff;
  color: var(--kd-black);
}

.comic-tile__status--odlozene {
  background: #555;
}

.comic-tile__title {
  margin: 0;
  font: 700 16px/1.25 var(--kd-font-heading);
  text-transform: uppercase;
}

.comic-tile__authors {
  margin: 0 0 4px;
  font-size: 13px;
  color: var(--kd-gray-500);
}
</style>
