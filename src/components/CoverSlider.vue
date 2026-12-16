<script setup lang="ts">
import ComicCover from './ComicCover.vue'
import type { Comic } from '@/data/comics'

defineProps<{
  comics: Comic[]
}>()
</script>

<template>
  <v-slide-group class="cover-slider" show-arrows="always" aria-label="Obálky komiksov">
    <template #prev>
      <v-icon icon="mdi-chevron-left-circle" size="30" color="#333" />
    </template>
    <template #next>
      <v-icon icon="mdi-chevron-right-circle" size="30" color="#333" />
    </template>

    <v-slide-group-item v-for="comic in comics" :key="comic.id">
      <RouterLink :to="`/komiks/${comic.id}`" class="cover-slider__item" :aria-label="comic.title">
        <ComicCover :comic="comic" />
      </RouterLink>
    </v-slide-group-item>

    <p v-if="comics.length === 0" class="cover-slider__empty">
      V tejto kategórii zatiaľ nič nie je.
    </p>
  </v-slide-group>
</template>

<style scoped>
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
