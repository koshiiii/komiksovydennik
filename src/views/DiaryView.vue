<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionTitle from '@/components/SectionTitle.vue'
import DiaryCard from '@/components/DiaryCard.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import EmptyState from '@/components/EmptyState.vue'
import { useComicsStore } from '@/stores/comics'
import { useDiaryStore } from '@/stores/diary'
import { useNotifyStore } from '@/stores/notify'

const comicsStore = useComicsStore()
const diaryStore = useDiaryStore()
const notify = useNotifyStore()

const dialogOpen = ref(false)
const comicId = ref<string | null>(null)
const title = ref('')
const note = ref('')

const comicOptions = computed(() =>
  comicsStore.comics.map((comic) => ({ value: comic.id, title: comic.title })),
)

const canSave = computed(() => !!comicId.value && title.value.trim() !== '')

function openDialog() {
  comicId.value = null
  title.value = ''
  note.value = ''
  dialogOpen.value = true
}

function addEntry() {
  if (!comicId.value) return
  diaryStore.addEntry(comicId.value, title.value.trim(), note.value.trim())
  dialogOpen.value = false
  notify.show('Záznam bol pridaný')
}

const entryToDelete = ref<string | null>(null)
const confirmOpen = ref(false)

function askRemove(id: string) {
  entryToDelete.value = id
  confirmOpen.value = true
}

function removeEntry() {
  if (!entryToDelete.value) return
  diaryStore.removeEntry(entryToDelete.value)
  notify.show('Záznam bol zmazaný')
}
</script>

<template>
  <div class="diary kd-container">
    <SectionTitle
      title="Denník čítania"
      level="h1"
      subtitle="Všetko, čo si prečítal, pekne po dňoch"
    />

    <div class="diary__actions">
      <v-btn
        color="primary"
        rounded="0"
        size="large"
        prepend-icon="mdi-plus"
        class="diary__add"
        @click="openDialog"
      >
        Nový záznam
      </v-btn>
    </div>

    <div class="diary__grid">
      <DiaryCard
        v-for="(entry, index) in diaryStore.entries"
        :key="entry.id"
        :entry="entry"
        :large="index < 2"
        :class="{ diary__wide: index < 2 }"
        removable
        @remove="askRemove"
      />
    </div>

    <EmptyState
      v-if="diaryStore.count === 0"
      icon="mdi-notebook-outline"
      title="Denník je prázdny"
      text="Pridaj prvý záznam o tom, čo si prečítal."
    />

    <v-dialog v-model="dialogOpen" max-width="520">
      <v-card rounded="0" class="entry-dialog">
        <v-card-title class="entry-dialog__title">Nový záznam</v-card-title>
        <v-card-text>
          <v-select v-model="comicId" :items="comicOptions" label="Komiks" />
          <v-text-field v-model="title" label="Čo si prečítal" placeholder="napr. Čísla 5 – 8" />
          <v-textarea v-model="note" label="Poznámka (nepovinné)" rows="2" auto-grow />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" rounded="0" @click="dialogOpen = false">Zrušiť</v-btn>
          <v-btn color="primary" variant="flat" rounded="0" :disabled="!canSave" @click="addEntry">
            Uložiť
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <ConfirmDialog
      v-model="confirmOpen"
      title="Zmazať záznam?"
      text="Záznam sa z denníka natrvalo odstráni."
      @confirm="removeEntry"
    />
  </div>
</template>

<style scoped>
.diary {
  padding-bottom: 64px;
}

.diary__actions {
  display: flex;
  justify-content: center;
  margin-bottom: 32px;
}

.diary__add {
  font-family: var(--kd-font-heading);
  letter-spacing: 1.2px;
  font-weight: 700;
}

.diary__grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 18px 30px;
}

.diary__grid > * {
  grid-column: span 2;
}

.diary__grid > .diary__wide {
  grid-column: span 3;
}

@media (max-width: 900px) {
  .diary__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .diary__grid > *,
  .diary__grid > .diary__wide {
    grid-column: span 1;
  }
}

@media (max-width: 600px) {
  .diary__grid {
    grid-template-columns: 1fr;
  }
}

.entry-dialog {
  padding: 8px;
}

.entry-dialog__title {
  font: 800 22px var(--kd-font-heading);
}
</style>
