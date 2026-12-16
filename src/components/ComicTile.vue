<script setup lang="ts">
import ComicCover from './ComicCover.vue'
import ReadingProgress from './ReadingProgress.vue'
import StarRating from './StarRating.vue'
import { STATUS_LABELS, type Comic } from '@/data/comics'

defineProps<{
  comic: Comic
}>()
</script>

<template>
  <RouterLink :to="`/komiks/${comic.id}`" class="comic-tile">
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
    <StarRating :model-value="comic.rating" readonly :size="16" />
  </RouterLink>
</template>

<style scoped>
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
  background: var(--kd-black);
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
