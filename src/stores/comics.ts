import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export type ReadingStatus = 'chcem-citat' | 'citam' | 'precitane'

export interface Comic {
  id: number
  title: string
  status: ReadingStatus
  rating: number
}

export const useComicsStore = defineStore(
  'comics',
  () => {
    const comics = ref<Comic[]>([])
    const count = computed(() => comics.value.length)

    function addComic(title: string) {
      comics.value.push({ id: Date.now(), title, status: 'chcem-citat', rating: 0 })
    }

    return { comics, count, addComic }
  },
  { persist: true },
)
