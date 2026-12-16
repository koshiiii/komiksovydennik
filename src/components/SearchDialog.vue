<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useComicsStore } from '@/stores/comics'
import ComicCover from './ComicCover.vue'

// v-model – či je vyhľadávanie otvorené
const open = defineModel<boolean>({ default: false })

const comicsStore = useComicsStore()
const query = ref('')

// Pri otvorení začíname s prázdnym hľadaním
watch(open, (isOpen) => {
  if (isOpen) query.value = ''
})

const results = computed(() => {
  const text = query.value.trim().toLowerCase()
  if (!text) return []
  return comicsStore.comics
    .filter(
      (comic) =>
        comic.title.toLowerCase().includes(text) || comic.authors.toLowerCase().includes(text),
    )
    .slice(0, 6)
})
</script>

<template>
  <v-dialog v-model="open" max-width="560">
    <v-card rounded="0" class="search-dialog">
      <v-text-field
        v-model="query"
        label="Hľadať komiks alebo autora"
        prepend-inner-icon="mdi-magnify"
        variant="outlined"
        rounded="0"
        hide-details
        autofocus
      />

      <ul v-if="results.length" class="search-dialog__results">
        <li v-for="comic in results" :key="comic.id">
          <RouterLink :to="`/komiks/${comic.id}`" class="search-dialog__item" @click="open = false">
            <span class="search-dialog__cover">
              <ComicCover :comic="comic" size="sm" />
            </span>
            <span>
              <span class="search-dialog__title">{{ comic.title }}</span>
              <span class="search-dialog__authors">{{ comic.authors }}</span>
            </span>
          </RouterLink>
        </li>
      </ul>
      <p v-else-if="query.trim()" class="search-dialog__empty">Nič sa nenašlo.</p>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.search-dialog {
  padding: 16px;
}

.search-dialog__results {
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
}

.search-dialog__item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 8px;
  text-decoration: none;
  color: var(--kd-black);
}

.search-dialog__item:hover {
  background: var(--kd-gray-50);
}

.search-dialog__cover {
  width: 44px;
  flex-shrink: 0;
}

.search-dialog__cover :deep(.comic-cover__top),
.search-dialog__cover :deep(.comic-cover__title) {
  display: none;
}

.search-dialog__title {
  display: block;
  font: 700 15px var(--kd-font-heading);
  text-transform: uppercase;
}

.search-dialog__authors {
  display: block;
  font-size: 13px;
  color: var(--kd-gray-500);
}

.search-dialog__empty {
  margin: 16px 0 4px;
  color: var(--kd-gray-500);
}
</style>
