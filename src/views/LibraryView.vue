<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionTitle from '@/components/SectionTitle.vue'
import FilterTabs from '@/components/FilterTabs.vue'
import ComicTile from '@/components/ComicTile.vue'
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

const activeTab = ref('vsetko')
const search = ref('')

const filteredComics = computed(() =>
  comics.value.filter((comic) => activeTab.value === 'vsetko' || comic.status === activeTab.value),
)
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
