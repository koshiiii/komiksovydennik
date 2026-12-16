<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionTitle from '@/components/SectionTitle.vue'
import FilterTabs from '@/components/FilterTabs.vue'
import DiaryCard from '@/components/DiaryCard.vue'
import ComicCover from '@/components/ComicCover.vue'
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

const active = ref(0)
const current = computed(() => readingNow.value[active.value])

function prev() {
  active.value = (active.value - 1 + readingNow.value.length) % readingNow.value.length
}

function next() {
  active.value = (active.value + 1) % readingNow.value.length
}
</script>

<template>
  <div class="home">
    <section class="hero" aria-label="Práve čítam">
      <v-window v-model="active" class="hero__window">
        <v-window-item v-for="comic in readingNow" :key="comic.id">
          <RouterLink :to="`/komiks/${comic.id}`" class="hero__slide">
            <div class="hero__text">
              <p class="hero__authors">{{ comic.authors }}</p>
              <h2 class="hero__title">
                <span class="hero__kicker">Práve čítam</span>
                {{ comic.title }}
              </h2>
              <p class="hero__tagline">{{ comic.tagline }}</p>
            </div>
            <div class="hero__art" :style="{ backgroundColor: comic.color }">
              <div class="hero__dots kd-halftone" aria-hidden="true"></div>
              <div class="hero__cover">
                <ComicCover :comic="comic" size="lg" />
              </div>
            </div>
          </RouterLink>
        </v-window-item>
      </v-window>

      <div class="hero__controls">
        <v-btn icon="mdi-chevron-left" variant="text" aria-label="Predchádzajúci" @click="prev" />
        <p v-if="current" class="hero__caption">
          {{ current.title }}: prečítaných {{ current.readIssues }} z {{ current.totalIssues }}
          {{ current.unit }}. Pokračuj ďalším číslom!
        </p>
        <v-btn icon="mdi-chevron-right" variant="text" aria-label="Ďalší" @click="next" />
      </div>

      <div class="hero__dots-nav">
        <button
          v-for="(comic, index) in readingNow"
          :key="comic.id"
          type="button"
          class="hero__dot"
          :class="{ 'hero__dot--active': index === active }"
          :aria-label="`Zobraziť ${comic.title}`"
          :aria-current="index === active"
          @click="active = index"
        ></button>
      </div>
    </section>

    <SectionTitle title="Objavuj" />
    <FilterTabs v-model="activeTab" :tabs="tabs" label="Filter komiksov" />
    <v-slide-group class="cover-slider" show-arrows="always" aria-label="Obálky komiksov">
      <template #prev>
        <v-icon icon="mdi-chevron-left-circle" size="30" />
      </template>
      <template #next>
        <v-icon icon="mdi-chevron-right-circle" size="30" />
      </template>

      <v-slide-group-item v-for="comic in sliderComics" :key="comic.id">
        <RouterLink
          :to="`/komiks/${comic.id}`"
          class="cover-slider__item"
          :aria-label="comic.title"
        >
          <ComicCover :comic="comic" />
        </RouterLink>
      </v-slide-group-item>

      <p v-if="sliderComics.length === 0" class="cover-slider__empty">
        V tejto kategórii zatiaľ nič nie je.
      </p>
    </v-slide-group>

    <div class="home__diary kd-container">
      <SectionTitle title="Z denníka" subtitle="Posledné záznamy z čítania" />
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

.hero__window {
  background: #111111;
}

.hero__slide {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  height: 390px;
  text-decoration: none;
  color: #fff;
  background: #111111;
}

.hero__text {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 16px;
  padding: 32px 48px;
}

.hero__authors {
  margin: 0;
  font: 700 14px var(--kd-font-heading);
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #e6e6e6;
}

.hero__title {
  margin: 0;
  font-family: var(--kd-font-comic);
  font-weight: 400;
  font-size: 84px;
  line-height: 0.9;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.hero__kicker {
  display: block;
  margin-bottom: 6px;
  font: 800 28px var(--kd-font-heading);
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--kd-accent);
}

.hero__tagline {
  margin: 0;
  font: 700 18px/1.35 var(--kd-font-heading);
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #fff;
  max-width: 460px;
}

.hero__art {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero__dots {
  position: absolute;
  inset: 0;
}

.hero__cover {
  position: relative;
  width: 210px;
  transform: rotate(4deg);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
}

.hero__controls {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 8px 8px 0;
}

.hero__caption {
  flex-grow: 1;
  margin: 0;
  padding: 18px 24px;
  background: #111111;
  color: #fff;
  text-align: center;
  font-size: 17px;
}

.hero__dots-nav {
  display: flex;
  justify-content: center;
  gap: 4px;
  padding: 10px 0 0;
}

.hero__dot {
  width: 24px;
  height: 24px;
  border: 0;
  background: transparent;
  cursor: pointer;
  position: relative;
}

.hero__dot::after {
  content: '';
  position: absolute;
  inset: 0;
  margin: auto;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #c4c4c4;
}

.hero__dot--active::after {
  background: var(--kd-black);
}

@media (max-width: 800px) {
  .hero__slide {
    grid-template-columns: 1fr;
    height: auto;
  }

  .hero__text {
    padding: 28px 24px;
  }

  .hero__title {
    font-size: 56px;
  }

  .hero__art {
    height: 300px;
  }

  .hero__cover {
    width: 160px;
  }
}

.cover-slider {
  padding-bottom: 48px;
}

.cover-slider__item {
  display: block;
  width: 170px;
  margin: 0 8px;
  text-decoration: none;
  transition: transform 0.15s ease;
}

.cover-slider__item:hover {
  transform: translateY(-4px);
}

.cover-slider__empty {
  margin: 0;
  padding: 100px 0;
  width: 100%;
  text-align: center;
  color: var(--kd-gray-500);
}
</style>
