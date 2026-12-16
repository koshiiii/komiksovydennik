<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import ComicForm from '@/components/ComicForm.vue'
import { useComicsStore } from '@/stores/comics'
import { useNotifyStore } from '@/stores/notify'
import type { ComicFormData } from '@/types/comic'

const router = useRouter()
const comicsStore = useComicsStore()
const notify = useNotifyStore()

// Prázdny formulár s predvolenými hodnotami
const form = ref<ComicFormData>({
  title: '',
  authors: '',
  publisher: '',
  year: new Date().getFullYear(),
  totalIssues: 1,
  unit: 'čísel',
  status: 'chcem-citat',
  color: '#1f5fd6',
  coverUrl: '',
  tagline: '',
})

function save() {
  const comic = comicsStore.addComic(form.value)
  notify.show(`${comic.title} bol pridaný do knižnice`)
  router.push(`/komiks/${comic.id}`)
}
</script>

<template>
  <div class="add-comic kd-container">
    <SectionTitle title="pridať komiks" level="h1" subtitle="Vyplň údaje o novom komikse" />
    <ComicForm
      v-model="form"
      submit-label="Pridať do knižnice"
      @submit="save"
      @cancel="router.push('/kniznica')"
    />
  </div>
</template>

<style scoped>
.add-comic {
  padding-bottom: 64px;
}
</style>
