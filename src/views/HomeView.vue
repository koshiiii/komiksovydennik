<script setup lang="ts">
import { ref } from 'vue'
import { useComicsStore } from '@/stores/comics'

const store = useComicsStore()
const title = ref('')

function add() {
  if (!title.value.trim()) return
  store.addComic(title.value.trim())
  title.value = ''
}
</script>

<template>
  <h1 class="text-h4 mb-4">Moje komiksy ({{ store.count }})</h1>
  <v-text-field v-model="title" label="Názov komiksu" @keyup.enter="add" />
  <v-btn color="primary" @click="add">Pridať</v-btn>
  <v-list>
    <v-list-item v-for="comic in store.comics" :key="comic.id" :title="comic.title" />
  </v-list>
</template>
