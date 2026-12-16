import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { sampleComics, type Comic, type ReadingStatus } from '@/data/comics'

/**
 * Store s knižnicou komiksov.
 * Stav sa vďaka pinia-plugin-persistedstate ukladá do localStorage,
 * takže po obnovení stránky sa nič nestratí.
 */
export const useComicsStore = defineStore(
  'comics',
  () => {
    // Pri prvom spustení naplníme knižnicu vzorovými komiksami
    const comics = ref<Comic[]>(structuredClone(sampleComics))

    // --- getters ---
    const count = computed(() => comics.value.length)

    const readingNow = computed(() => comics.value.filter((comic) => comic.status === 'citam'))

    const issuesRead = computed(() =>
      comics.value
        .filter((comic) => comic.unit === 'čísel')
        .reduce((sum, comic) => sum + comic.readIssues, 0),
    )

    function findById(id: string): Comic | undefined {
      return comics.value.find((comic) => comic.id === id)
    }

    function byStatus(status: ReadingStatus): Comic[] {
      return comics.value.filter((comic) => comic.status === status)
    }

    // --- actions ---
    function resetToSample() {
      comics.value = structuredClone(sampleComics)
    }

    return { comics, count, readingNow, issuesRead, findById, byStatus, resetToSample }
  },
  {
    persist: {
      key: 'komiksovy-dennik:comics',
      pick: ['comics'],
    },
  },
)
