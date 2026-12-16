import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { sampleComics, type Comic, type ReadingStatus } from '@/data/comics'

// Údaje, ktoré používateľ vyplní vo formulári (zvyšok doplní store)
export type ComicFormData = Omit<Comic, 'id' | 'readIssues' | 'rating' | 'ink'>

// Na tmavej obálke biely text, na svetlej čierny
export function inkFor(color: string): string {
  const r = parseInt(color.slice(1, 3), 16)
  const g = parseInt(color.slice(3, 5), 16)
  const b = parseInt(color.slice(5, 7), 16)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness > 150 ? '#111111' : '#ffffff'
}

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
    function addComic(data: ComicFormData): Comic {
      const comic: Comic = {
        ...data,
        id: `${Date.now()}`,
        readIssues: 0,
        rating: 0,
        ink: inkFor(data.color),
      }
      comics.value.push(comic)
      return comic
    }

    function updateComic(id: string, data: ComicFormData) {
      const comic = findById(id)
      if (!comic) return
      Object.assign(comic, data, { ink: inkFor(data.color) })
      // ak sa zmenší počet čísel, prečítané nesmú byť viac ako všetky
      comic.readIssues = Math.min(comic.readIssues, comic.totalIssues)
    }

    function removeComic(id: string) {
      comics.value = comics.value.filter((comic) => comic.id !== id)
    }

    // Nastaví počet prečítaných čísel a podľa neho aj stav čítania
    function setReadIssues(id: string, readIssues: number) {
      const comic = findById(id)
      if (!comic) return
      comic.readIssues = Math.max(0, Math.min(readIssues, comic.totalIssues))

      if (comic.readIssues === comic.totalIssues) {
        comic.status = 'precitane'
      } else if (comic.readIssues > 0) {
        comic.status = 'citam'
      }
    }

    function setStatus(id: string, status: ReadingStatus) {
      const comic = findById(id)
      if (comic) comic.status = status
    }

    function setRating(id: string, rating: number) {
      const comic = findById(id)
      if (comic) comic.rating = rating
    }

    function resetToSample() {
      comics.value = structuredClone(sampleComics)
    }

    return {
      comics,
      count,
      readingNow,
      issuesRead,
      findById,
      byStatus,
      addComic,
      updateComic,
      removeComic,
      setReadIssues,
      setStatus,
      setRating,
      resetToSample,
    }
  },
  {
    persist: {
      key: 'komiksovy-dennik:comics',
      pick: ['comics'],
    },
  },
)
