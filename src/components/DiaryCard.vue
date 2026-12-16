<script setup lang="ts">
import { computed, ref } from 'vue'
import type { DiaryEntry } from '@/types/comic'
import { useComicsStore } from '@/stores/comics'

const props = withDefaults(
  defineProps<{
    entry: DiaryEntry
    large?: boolean
    removable?: boolean
  }>(),
  { large: false, removable: false },
)

const emit = defineEmits<{
  remove: [id: string]
}>()

const comicsStore = useComicsStore()
const comic = computed(() => comicsStore.findById(props.entry.comicId))

const imageFailed = ref(false)
const showCover = computed(() => !!comic.value?.coverUrl && !imageFailed.value)
</script>

<template>
  <article class="diary-card" :class="{ 'diary-card--large': large }">
    <RouterLink :to="`/komiks/${entry.comicId}`" class="diary-card__link">
      <div
        class="diary-card__banner"
        :class="{ 'diary-card__banner--cover': showCover }"
        :style="{ backgroundColor: comic?.color, color: comic?.ink }"
        aria-hidden="true"
      >
        <div class="diary-card__dots kd-halftone"></div>
        <span class="diary-card__badge">{{ comic?.publisher }}</span>
        <span class="diary-card__banner-title">{{ comic?.title }}</span>
        <img
          v-if="showCover"
          :src="comic?.coverUrl"
          alt=""
          class="diary-card__cover"
          loading="lazy"
          @error="imageFailed = true"
        />
      </div>
      <div class="diary-card__body">
        <h3 class="diary-card__title">{{ entry.title }}</h3>
        <time class="diary-card__date">{{ entry.date }}</time>
      </div>
    </RouterLink>
    <v-btn
      v-if="removable"
      class="diary-card__remove"
      icon="mdi-delete-outline"
      size="small"
      variant="flat"
      aria-label="Zmazať záznam"
      @click="emit('remove', entry.id)"
    />
  </article>
</template>

<style scoped>
.diary-card {
  position: relative;
  background: var(--kd-gray-50);
  height: 100%;
}

.diary-card__link {
  display: flex;
  flex-direction: column;
  height: 100%;
  text-decoration: none;
  color: var(--kd-black);
}

.diary-card__banner {
  position: relative;
  height: 180px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 24px;
}

.diary-card--large .diary-card__banner {
  height: 200px;
}

.diary-card__dots {
  position: absolute;
  inset: 0;
}

.diary-card__badge {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 2px 6px;
  border: 2px solid currentColor;
  font: 700 11px/1 var(--kd-font-heading);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.diary-card__banner-title {
  position: relative;
  font-family: var(--kd-font-comic);
  font-size: 52px;
  line-height: 0.95;
  letter-spacing: 1px;
  text-align: center;
  text-transform: uppercase;
  transition: transform 0.2s ease;
}

.diary-card--large .diary-card__banner-title {
  font-size: 72px;
}

.diary-card__link:hover .diary-card__banner-title {
  transform: scale(1.05);
}

.diary-card__banner--cover {
  justify-content: flex-start;
  gap: 20px;
}

.diary-card__banner--cover .diary-card__banner-title {
  flex: 1;
  min-width: 0;
  margin-top: 18px;
  font-size: 30px;
  text-align: left;
}

.diary-card--large .diary-card__banner--cover .diary-card__banner-title {
  font-size: 48px;
}

.diary-card__cover {
  position: relative;
  height: 82%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  transform: rotate(4deg);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.4);
  transition: transform 0.2s ease;
}

.diary-card__link:hover .diary-card__cover {
  transform: rotate(0deg) scale(1.04);
}

.diary-card__link:hover .diary-card__banner--cover .diary-card__banner-title {
  transform: none;
}

.diary-card__body {
  padding: 18px 16px 24px;
}

.diary-card__title {
  margin: 0;
  font: 700 19px/1.25 var(--kd-font-heading);
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.diary-card--large .diary-card__title {
  font-size: 26px;
}

.diary-card__date {
  display: block;
  margin-top: 10px;
  font-size: 14px;
  letter-spacing: 0.5px;
  color: var(--kd-text-soft);
}
.diary-card__remove {
  position: absolute;
  right: 10px;
  bottom: 10px;
}

@media (max-width: 600px) {
  .diary-card--large .diary-card__banner--cover .diary-card__banner-title {
    font-size: 30px;
  }
}
</style>
