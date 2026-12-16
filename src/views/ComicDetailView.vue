<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ComicCover from '@/components/ComicCover.vue'
import ReadingProgress from '@/components/ReadingProgress.vue'
import DiaryCard from '@/components/DiaryCard.vue'
import FilterTabs from '@/components/FilterTabs.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import { STATUS_LABELS, type ReadingStatus } from '@/types/comic'
import { useComicsStore } from '@/stores/comics'
import { useDiaryStore } from '@/stores/diary'
import { useNotifyStore } from '@/stores/notify'
import EmptyState from '@/components/EmptyState.vue'

const route = useRoute()
const router = useRouter()
const comicsStore = useComicsStore()
const diaryStore = useDiaryStore()
const notify = useNotifyStore()

const id = computed(() => String(route.params.id))
const comic = computed(() => comicsStore.findById(id.value))
const entries = computed(() => diaryStore.entriesForComic(id.value))

const statusTabs = Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label }))

const status = computed({
  get: () => comic.value?.status ?? '',
  set: (value: string) => comicsStore.setStatus(id.value, value as ReadingStatus),
})

const rating = computed({
  get: () => comic.value?.rating ?? 0,
  set: (value: number) => comicsStore.setRating(id.value, value),
})

const issues = computed(() =>
  Array.from({ length: comic.value?.totalIssues ?? 0 }, (_, index) => ({
    number: index + 1,
    isRead: index < (comic.value?.readIssues ?? 0),
  })),
)

const isFinished = computed(
  () => !!comic.value && comic.value.readIssues >= comic.value.totalIssues,
)

function changeProgress(newRead: number) {
  if (!comic.value) return
  const oldRead = comic.value.readIssues
  comicsStore.setReadIssues(id.value, newRead)

  if (newRead > oldRead) {
    const range = newRead - oldRead === 1 ? `číslo ${newRead}` : `čísla ${oldRead + 1} – ${newRead}`
    diaryStore.addEntry(id.value, `${comic.value.title}: prečítané ${range}`)
    notify.show(`Zapísané do denníka: ${range}`)
  }
}

function readNextIssue() {
  if (comic.value) changeProgress(comic.value.readIssues + 1)
}

function toggleIssue(issue: number) {
  if (!comic.value) return
  changeProgress(issue <= comic.value.readIssues ? issue - 1 : issue)
}

const deleteOpen = ref(false)

function deleteComic() {
  diaryStore.removeEntriesForComic(id.value)
  comicsStore.removeComic(id.value)
  notify.show('Komiks bol zmazaný')
  router.push('/kniznica')
}
</script>

<template>
  <div class="detail kd-container">
    <RouterLink to="/kniznica" class="detail__back">
      <v-icon icon="mdi-chevron-left" size="20" />
      Späť do knižnice
    </RouterLink>

    <div v-if="comic" class="detail__layout">
      <aside class="detail__aside">
        <ComicCover :comic="comic" size="lg" />
        <v-btn
          block
          color="#e3262f"
          rounded="0"
          size="x-large"
          prepend-icon="mdi-plus"
          class="detail__btn"
          :disabled="isFinished"
          @click="readNextIssue"
        >
          {{ isFinished ? 'Dočítané' : 'Prečítal som ďalšie číslo' }}
        </v-btn>
        <div class="detail__aside-row">
          <v-btn
            :to="`/komiks/${comic.id}/upravit`"
            variant="outlined"
            rounded="0"
            prepend-icon="mdi-pencil"
          >
            Upraviť
          </v-btn>
          <v-btn
            variant="outlined"
            rounded="0"
            prepend-icon="mdi-delete-outline"
            @click="deleteOpen = true"
          >
            Odstrániť
          </v-btn>
        </div>
      </aside>

      <div class="detail__main">
        <p class="detail__meta">{{ comic.publisher }} · {{ comic.year }}</p>
        <h1 class="detail__title">{{ comic.title }}</h1>
        <p class="detail__authors">{{ comic.authors }}</p>

        <div class="detail__controls">
          <FilterTabs
            v-model="status"
            :tabs="statusTabs"
            label="Stav čítania"
            class="detail__status"
          />
          <v-rating
            v-model="rating"
            size="28"
            length="5"
            density="compact"
            color="#c9c9c9"
            active-color="#e3262f"
            empty-icon="mdi-star-outline"
            full-icon="mdi-star"
            :aria-label="`Hodnotenie ${rating} z 5`"
          />
        </div>

        <section class="detail__box">
          <ReadingProgress :read="comic.readIssues" :total="comic.totalIssues" :unit="comic.unit" />
          <p class="detail__bookmark">
            Záložka: ďalšie na rade je
            <strong>
              {{ Math.min(comic.readIssues + 1, comic.totalIssues) }}.
              {{ comic.unit === 'čísel' ? 'číslo' : 'zväzok' }}
            </strong>
          </p>
        </section>

        <section class="detail__section">
          <h2 class="detail__heading">{{ comic.unit === 'čísel' ? 'Čísla' : 'Zväzky' }}</h2>
          <ul class="issue-grid" aria-label="Čísla komiksu">
            <li v-for="issue in issues" :key="issue.number">
              <button
                type="button"
                class="issue-grid__issue"
                :class="{ 'issue-grid__issue--read': issue.isRead }"
                :aria-pressed="issue.isRead"
                :aria-label="`Číslo ${issue.number}${issue.isRead ? ', prečítané' : ''}`"
                @click="toggleIssue(issue.number)"
              >
                {{ issue.number }}
              </button>
            </li>
          </ul>
        </section>

        <section class="detail__section">
          <h2 class="detail__heading">Z denníka</h2>
          <div v-if="entries.length" class="detail__entries">
            <DiaryCard v-for="entry in entries" :key="entry.id" :entry="entry" />
          </div>
          <EmptyState
            v-else
            title="Zatiaľ žiadne záznamy"
            text="Keď si označíš prečítané čísla, zapíšu sa sem."
          />
        </section>
      </div>
    </div>

    <div v-else class="detail__missing">
      <h1 class="detail__title">Komiks sa nenašiel</h1>
      <v-btn to="/kniznica" color="primary" rounded="0">Späť do knižnice</v-btn>
    </div>

    <ConfirmDialog
      v-model="deleteOpen"
      title="Zmazať komiks?"
      :text="`Komiks ${comic?.title ?? ''} aj jeho záznamy v denníku sa natrvalo zmažú.`"
      @confirm="deleteComic"
    />
  </div>
</template>

<style scoped>
.detail {
  padding-top: 20px;
  padding-bottom: 64px;
}

.detail__back {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 44px;
  font: 700 13px var(--kd-font-heading);
  letter-spacing: 1.2px;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--kd-text-soft);
}

.detail__layout {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
  margin-top: 16px;
}

.detail__aside {
  align-self: flex-start;
  flex: 1 1 280px;
  max-width: 320px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.detail__btn {
  flex: none;
  font-family: var(--kd-font-heading);
  letter-spacing: 1px;
  font-weight: 700;
}

.detail__aside-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.detail__main {
  flex: 999 1 520px;
  min-width: 0;
}

.detail__meta {
  margin: 0;
  font: 700 13px var(--kd-font-heading);
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--kd-accent);
}

.detail__title {
  margin: 6px 0 0;
  font: 400 68px/1.05 var(--kd-font-comic);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.detail__authors {
  margin: 10px 0 0;
  font-size: 16px;
  color: var(--kd-text-soft);
}

.detail__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 24px;
  margin-top: 24px;
}

.detail__status :deep(.filter-tabs__tab) {
  padding: 6px 16px;
}

.detail__controls :deep(.filter-tabs) {
  padding: 0;
  justify-content: flex-start;
}

.detail__box {
  margin-top: 24px;
  padding: 24px;
  background: var(--kd-gray-50);
}

.detail__bookmark {
  margin: 14px 0 0;
  font-size: 15px;
  color: var(--kd-text-soft);
}

.detail__section {
  margin-top: 40px;
}

.detail__heading {
  margin: 0 0 16px;
  font: 800 28px var(--kd-font-heading);
}

.detail__entries {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 18px;
}

.detail__missing {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  padding: 48px 0;
}

.issue-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(40px, 1fr));
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.issue-grid__issue {
  width: 100%;
  height: 40px;
  border: 1px solid var(--kd-gray-200);
  background: var(--kd-white);
  font: 600 12px var(--kd-font-body);
  color: var(--kd-text-soft);
  cursor: pointer;
}

.issue-grid__issue:hover {
  border-color: var(--kd-black);
}

.issue-grid__issue--read {
  background: var(--kd-issue-read-bg);
  border-color: var(--kd-issue-read-bg);
  color: var(--kd-issue-read-text);
}
</style>
