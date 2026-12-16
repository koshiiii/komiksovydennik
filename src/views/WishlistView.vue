<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionTitle from '@/components/SectionTitle.vue'
import ComicCover from '@/components/ComicCover.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import EmptyState from '@/components/EmptyState.vue'
import { useComicsStore } from '@/stores/comics'
import { useDiaryStore } from '@/stores/diary'
import { useNotifyStore } from '@/stores/notify'
import type { Comic } from '@/types/comic'

const comicsStore = useComicsStore()
const diaryStore = useDiaryStore()
const notify = useNotifyStore()

const wishlist = computed(() => comicsStore.byStatus('chcem-citat'))

function startReading(comic: Comic) {
  comicsStore.setStatus(comic.id, 'citam')
  diaryStore.addEntry(comic.id, `${comic.title}: začínam čítať`)
  notify.show(`${comic.title} sa presunul medzi práve čítané`)
}

// Odobratie komiksu – najprv sa opýtame cez ConfirmDialog
const comicToRemove = ref<Comic | null>(null)
const confirmOpen = ref(false)

function askRemove(comic: Comic) {
  comicToRemove.value = comic
  confirmOpen.value = true
}

function removeComic() {
  if (!comicToRemove.value) return
  diaryStore.removeEntriesForComic(comicToRemove.value.id)
  comicsStore.removeComic(comicToRemove.value.id)
  notify.show('Komiks bol odstránený')
}
</script>

<template>
  <div class="wishlist kd-container">
    <SectionTitle title="chcem čítať" level="h1" subtitle="Komiksy, na ktoré sa ešte len chystáš" />

    <ul class="wishlist__list">
      <li v-for="comic in wishlist" :key="comic.id" class="wishlist__item">
        <RouterLink :to="`/komiks/${comic.id}`" class="wishlist__cover">
          <ComicCover :comic="comic" size="sm" />
        </RouterLink>
        <div class="wishlist__info">
          <p class="wishlist__meta">
            {{ comic.publisher }} · {{ comic.year }} · {{ comic.totalIssues }} {{ comic.unit }}
          </p>
          <h2 class="wishlist__title">{{ comic.title }}</h2>
          <p class="wishlist__authors">{{ comic.authors }}</p>
          <p class="wishlist__tagline">{{ comic.tagline }}</p>
        </div>
        <div class="wishlist__actions">
          <v-btn
            color="#e3262f"
            rounded="0"
            prepend-icon="mdi-book-open-variant"
            @click="startReading(comic)"
          >
            Začať čítať
          </v-btn>
          <v-btn variant="text" rounded="0" prepend-icon="mdi-close" @click="askRemove(comic)">
            Odobrať
          </v-btn>
        </div>
      </li>
    </ul>

    <EmptyState
      v-if="wishlist.length === 0"
      title="Zoznam je prázdny"
      text="Pridaj komiks so stavom „Chcem čítať“ a zobrazí sa tu."
    >
      <v-btn to="/pridat" color="#111" rounded="0">Pridať komiks</v-btn>
    </EmptyState>

    <ConfirmDialog
      v-model="confirmOpen"
      title="Odobrať komiks?"
      :text="`${comicToRemove?.title ?? ''} sa odstráni z knižnice.`"
      confirm-label="Odobrať"
      @confirm="removeComic"
    />
  </div>
</template>

<style scoped>
.wishlist {
  padding-bottom: 64px;
}

.wishlist__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.wishlist__item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  padding: 18px;
  background: var(--kd-gray-50);
}

.wishlist__cover {
  width: 110px;
  flex-shrink: 0;
}

.wishlist__info {
  flex: 1 1 280px;
  min-width: 0;
}

.wishlist__meta {
  margin: 0;
  font: 700 12px var(--kd-font-heading);
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--kd-accent);
}

.wishlist__title {
  margin: 4px 0 0;
  font: 400 40px/1 var(--kd-font-comic);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.wishlist__authors {
  margin: 6px 0 0;
  font-size: 14px;
  color: #444;
}

.wishlist__tagline {
  margin: 10px 0 0;
  font-size: 15px;
}

.wishlist__actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
