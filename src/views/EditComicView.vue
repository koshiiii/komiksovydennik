<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import ComicForm from '@/components/ComicForm.vue'
import { useComicsStore } from '@/stores/comics'
import { useNotifyStore } from '@/stores/notify'
import type { ComicFormData } from '@/types/comic'

const route = useRoute()
const router = useRouter()
const comicsStore = useComicsStore()
const notify = useNotifyStore()

const id = String(route.params.id)
const comic = comicsStore.findById(id)

// Do formulára skopírujeme aktuálne údaje komiksu
const form = ref<ComicFormData | null>(
  comic
    ? {
        title: comic.title,
        authors: comic.authors,
        publisher: comic.publisher,
        year: comic.year,
        totalIssues: comic.totalIssues,
        unit: comic.unit,
        status: comic.status,
        color: comic.color,
        coverUrl: comic.coverUrl ?? '',
        tagline: comic.tagline,
      }
    : null,
)

function save() {
  if (!form.value) return
  comicsStore.updateComic(id, form.value)
  notify.show('Zmeny boli uložené')
  router.push(`/komiks/${id}`)
}
</script>

<template>
  <div class="edit-comic kd-container">
    <SectionTitle title="upraviť komiks" level="h1" :subtitle="comic?.title" />
    <ComicForm
      v-if="form"
      v-model="form"
      submit-label="Uložiť zmeny"
      @submit="save"
      @cancel="router.push(`/komiks/${id}`)"
    />
    <p v-else class="edit-comic__missing">Komiks sa nenašiel.</p>
  </div>
</template>

<style scoped>
.edit-comic {
  padding-bottom: 64px;
}

.edit-comic__missing {
  text-align: center;
  color: var(--kd-gray-500);
}
</style>
