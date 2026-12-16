import { computed } from 'vue'
import { useComicsStore } from '@/stores/comics'
import { useDiaryStore } from '@/stores/diary'

// Všetky výpočty štatistík na jednom mieste – stránka ich len zobrazí
export function useComicStats() {
  const comicsStore = useComicsStore()
  const diaryStore = useDiaryStore()

  const issuesRead = computed(() => comicsStore.issuesRead)
  const finishedCount = computed(() => comicsStore.byStatus('precitane').length)
  const diaryCount = computed(() => diaryStore.count)

  const averageRating = computed(() => {
    const rated = comicsStore.comics.filter((comic) => comic.rating > 0)
    if (rated.length === 0) return '–'
    const sum = rated.reduce((total, comic) => total + comic.rating, 0)
    return (sum / rated.length).toFixed(1)
  })

  // Počet komiksov podľa vydavateľa – pre stĺpcový graf
  const publishers = computed(() => {
    const counts = new Map<string, number>()
    for (const comic of comicsStore.comics) {
      counts.set(comic.publisher, (counts.get(comic.publisher) ?? 0) + 1)
    }
    const max = Math.max(1, ...counts.values())
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count, width: `${(count / max) * 100}%` }))
  })

  return { issuesRead, finishedCount, diaryCount, averageRating, publishers }
}
