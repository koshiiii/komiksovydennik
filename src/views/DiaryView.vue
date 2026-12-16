<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import DiaryCard from '@/components/DiaryCard.vue'
import DiaryEntryDialog from '@/components/DiaryEntryDialog.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import { ref } from 'vue'
import { useDiaryStore } from '@/stores/diary'
import { useNotifyStore } from '@/stores/notify'
import EmptyState from '@/components/EmptyState.vue'

const diaryStore = useDiaryStore()
const notify = useNotifyStore()

const dialogOpen = ref(false)
const entryToDelete = ref<string | null>(null)
const confirmOpen = ref(false)

function addEntry(comicId: string, title: string, note: string) {
  diaryStore.addEntry(comicId, title, note)
  notify.show('Záznam bol pridaný')
}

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
      title="denník čítania"
      level="h1"
      subtitle="Všetko, čo si prečítal, pekne po dňoch"
    />

    <div class="diary__actions">
      <v-btn
        color="#111"
        rounded="0"
        size="large"
        prepend-icon="mdi-plus"
        class="diary__add"
        @click="dialogOpen = true"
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

    <DiaryEntryDialog v-model="dialogOpen" @save="addEntry" />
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
</style>
