import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { sampleDiary } from '@/data/comics'
import type { DiaryEntry } from '@/types/comic'

// Store s denníkom čítania – zoznam záznamov, ktoré sa ukladajú do localStorage
export const useDiaryStore = defineStore(
  'diary',
  () => {
    const entries = ref<DiaryEntry[]>(structuredClone(sampleDiary))

    const count = computed(() => entries.value.length)

    // Záznamy jedného komiksu (napr. pre detail komiksu)
    function entriesForComic(comicId: string): DiaryEntry[] {
      return entries.value.filter((entry) => entry.comicId === comicId)
    }

    // Pridá nový záznam na začiatok zoznamu (najnovší je hore)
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

    // Pri zmazaní komiksu zmažeme aj jeho záznamy
    function removeEntriesForComic(comicId: string) {
      entries.value = entries.value.filter((entry) => entry.comicId !== comicId)
    }

    return { entries, count, entriesForComic, addEntry, removeEntry, removeEntriesForComic }
  },
  {
    persist: {
      key: 'komiksovy-dennik:diary',
      pick: ['entries'],
    },
  },
)
