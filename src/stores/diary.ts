import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { sampleDiary, type DiaryEntry } from '@/data/comics'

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

    return { entries, count, entriesForComic, addEntry, removeEntry }
  },
  {
    persist: {
      key: 'komiksovy-dennik:diary',
      pick: ['entries'],
    },
  },
)
