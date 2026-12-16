import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { sampleDiary } from '@/data/comics'
import type { DiaryEntry } from '@/types/comic'

export const useDiaryStore = defineStore(
  'diary',
  () => {
    const entries = ref<DiaryEntry[]>(structuredClone(sampleDiary))

    const count = computed(() => entries.value.length)

    function entriesForComic(comicId: string): DiaryEntry[] {
      return entries.value.filter((entry) => entry.comicId === comicId)
    }

    function addEntry(comicId: string, title: string, note = '') {
      entries.value.unshift({
        id: Date.now().toString(),
        comicId,
        title,
        note,
        date: new Date().toLocaleDateString('sk-SK', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
      })
    }

    function removeEntry(id: string) {
      entries.value = entries.value.filter((entry) => entry.id !== id)
    }

    function removeEntriesForComic(comicId: string) {
      entries.value = entries.value.filter((entry) => entry.comicId !== comicId)
    }

    return { entries, count, entriesForComic, addEntry, removeEntry, removeEntriesForComic }
  },
  {
    persist: {
      key: 'komiksovy-dennik:diary-v2',
      pick: ['entries'],
    },
  },
)
