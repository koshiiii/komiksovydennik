<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Comic } from '@/types/comic'

const props = withDefaults(
  defineProps<{
    comic: Comic
    size?: 'sm' | 'md' | 'lg'
  }>(),
  { size: 'md' },
)

const imageFailed = ref(false)
watch(
  () => props.comic.coverUrl,
  () => (imageFailed.value = false),
)

const showImage = computed(() => !!props.comic.coverUrl && !imageFailed.value)

const coverStyle = computed(() => ({
  backgroundColor: props.comic.color,
  color: props.comic.ink,
}))
</script>

<template>
  <figure class="comic-cover" :class="`comic-cover--${size}`" :style="coverStyle">
    <img
      v-if="showImage"
      :src="comic.coverUrl"
      :alt="`Obálka komiksu ${comic.title}`"
      class="comic-cover__image"
      loading="lazy"
      @error="imageFailed = true"
    />
    <template v-else>
      <div class="comic-cover__dots kd-halftone" aria-hidden="true"></div>
      <svg class="comic-cover__burst" viewBox="0 0 100 100" aria-hidden="true">
        <polygon
          points="50,2 58,30 86,14 70,40 98,50 70,60 86,86 58,70 50,98 42,70 14,86 30,60 2,50 30,40 14,14 42,30"
        />
      </svg>
      <div class="comic-cover__top">
        <span class="comic-cover__publisher">{{ comic.publisher }}</span>
        <span class="comic-cover__issue">#1</span>
      </div>
      <figcaption class="comic-cover__title">{{ comic.title }}</figcaption>
      <div class="comic-cover__authors">{{ comic.authors }}</div>
    </template>
  </figure>
</template>

<style scoped>
.comic-cover {
  position: relative;
  margin: 0;
  width: 100%;
  aspect-ratio: 2 / 3;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 10px 12px 12px;
  box-sizing: border-box;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  container-type: inline-size;
}

.comic-cover__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.comic-cover__dots {
  position: absolute;
  inset: 0;
}

.comic-cover__burst {
  position: absolute;
  width: 115%;
  left: -8%;
  top: 22%;
  fill: currentColor;
  opacity: 0.14;
}

.comic-cover__top {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.comic-cover__publisher {
  padding: 2px 5px;
  border: 2px solid currentColor;
  font: 700 10px/1 var(--kd-font-heading);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.comic-cover__issue {
  font: 22px/1 var(--kd-font-comic);
}

.comic-cover__title {
  position: relative;
  margin-top: auto;
  font-family: var(--kd-font-comic);
  font-size: 13cqw;
  line-height: 0.95;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  overflow-wrap: normal;
}

.comic-cover__authors {
  position: relative;
  margin-top: 6px;
  font: 600 10px/1.3 var(--kd-font-body);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  opacity: 0.85;
}

.comic-cover--sm .comic-cover__authors {
  display: none;
}

.comic-cover--lg {
  padding: 18px 20px 20px;
}

.comic-cover--lg .comic-cover__publisher {
  font-size: 13px;
}

.comic-cover--lg .comic-cover__issue {
  font-size: 36px;
}

.comic-cover--lg .comic-cover__authors {
  font-size: 12px;
}
</style>
