<script setup lang="ts">
import { computed, ref } from 'vue'
import ComicCover from './ComicCover.vue'
import type { Comic } from '@/types/comic'

const props = defineProps<{
  comics: Comic[]
}>()

const active = ref(0)

const current = computed(() => props.comics[active.value])

function prev() {
  active.value = (active.value - 1 + props.comics.length) % props.comics.length
}

function next() {
  active.value = (active.value + 1) % props.comics.length
}
</script>

<template>
  <section class="hero" aria-label="Práve čítam">
    <v-window v-model="active" class="hero__window">
      <v-window-item v-for="comic in comics" :key="comic.id">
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
        v-for="(comic, index) in comics"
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
</template>

<style scoped>
.hero__window {
  background: var(--kd-black);
}

.hero__slide {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  height: 390px;
  text-decoration: none;
  color: #fff;
  background: var(--kd-black);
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
  background: var(--kd-black);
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
</style>
