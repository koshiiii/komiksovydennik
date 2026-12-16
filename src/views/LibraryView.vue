<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionTitle from '@/components/SectionTitle.vue'
import FilterTabs from '@/components/FilterTabs.vue'
import ComicTile from '@/components/ComicTile.vue'
import EmptyState from '@/components/EmptyState.vue'
import { storeToRefs } from 'pinia'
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

// 1. filter podľa stavu, 2. hľadanie v názve a autoroch, 3. triedenie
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
      title="moja knižnica"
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
        color="#111"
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
      <ComicTile v-for="comic in filteredComics" :key="comic.id" :comic="comic" />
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
</style>
