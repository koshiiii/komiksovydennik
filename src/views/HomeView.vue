<script setup lang="ts">
import { computed, ref } from 'vue'
import HeroCarousel from '@/components/HeroCarousel.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import FilterTabs from '@/components/FilterTabs.vue'
import CoverSlider from '@/components/CoverSlider.vue'
import DiaryCard from '@/components/DiaryCard.vue'
import { storeToRefs } from 'pinia'
import { useComicsStore } from '@/stores/comics'
import { useDiaryStore } from '@/stores/diary'

const tabs = [
  { value: 'vsetko', label: 'Všetko' },
  { value: 'citam', label: 'Čítam' },
  { value: 'precitane', label: 'Prečítané' },
  { value: 'chcem-citat', label: 'Chcem čítať' },
  { value: 'Image', label: 'Image' },
  { value: 'DC', label: 'DC' },
  { value: 'Marvel', label: 'Marvel' },
  { value: 'Vertigo', label: 'Vertigo' },
]

const comicsStore = useComicsStore()
const { comics, readingNow } = storeToRefs(comicsStore)

const activeTab = ref('vsetko')

const sliderComics = computed(() => {
  if (activeTab.value === 'vsetko') return comics.value
  return comics.value.filter(
    (comic) => comic.status === activeTab.value || comic.publisher === activeTab.value,
  )
})

const diaryStore = useDiaryStore()
const featuredEntries = computed(() => diaryStore.entries.slice(0, 2))
const otherEntries = computed(() => diaryStore.entries.slice(2, 8))
</script>

<template>
  <div class="home">
    <HeroCarousel :comics="readingNow" />

    <SectionTitle title="objavuj" />
    <FilterTabs v-model="activeTab" :tabs="tabs" label="Filter komiksov" />
    <CoverSlider :comics="sliderComics" />

    <div class="home__diary kd-container">
      <SectionTitle title="z denníka" subtitle="Posledné záznamy z čítania" />
      <div class="home__grid home__grid--two">
        <DiaryCard v-for="entry in featuredEntries" :key="entry.id" :entry="entry" large />
      </div>
      <div class="home__grid home__grid--three">
        <DiaryCard v-for="entry in otherEntries" :key="entry.id" :entry="entry" />
      </div>
      <div class="home__more">
        <v-btn to="/dennik" variant="outlined" rounded="0" size="large" class="home__more-btn">
          Celý denník
        </v-btn>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home {
  padding-top: 0;
}

.home__diary {
  background: var(--kd-white);
  padding-bottom: 56px;
}

.home__grid {
  display: grid;
  gap: 18px 30px;
  margin-bottom: 18px;
}

.home__grid--two {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.home__grid--three {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.home__more {
  display: flex;
  justify-content: center;
  padding-top: 24px;
}

.home__more-btn {
  font-family: var(--kd-font-heading);
  letter-spacing: 1.5px;
  font-weight: 700;
}

@media (max-width: 900px) {
  .home__grid--three {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .home__grid--two,
  .home__grid--three {
    grid-template-columns: 1fr;
  }
}
</style>
