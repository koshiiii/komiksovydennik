<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useComicsStore } from '@/stores/comics'

const emit = defineEmits<{
  save: [comicId: string, title: string, note: string]
}>()

// v-model – či je dialóg otvorený
const open = defineModel<boolean>({ default: false })

const comicsStore = useComicsStore()
const comicOptions = computed(() =>
  comicsStore.comics.map((comic) => ({ value: comic.id, title: comic.title })),
)

const comicId = ref<string | null>(null)
const title = ref('')
const note = ref('')

// Pri každom otvorení začíname s prázdnym formulárom
watch(open, (isOpen) => {
  if (isOpen) {
    comicId.value = null
    title.value = ''
    note.value = ''
  }
})

const canSave = computed(() => !!comicId.value && title.value.trim() !== '')

function save() {
  if (!comicId.value) return
  emit('save', comicId.value, title.value.trim(), note.value.trim())
  open.value = false
}
</script>

<template>
  <v-dialog v-model="open" max-width="520">
    <v-card rounded="0" class="entry-dialog">
      <v-card-title class="entry-dialog__title">Nový záznam</v-card-title>
      <v-card-text>
        <v-select v-model="comicId" :items="comicOptions" label="Komiks" />
        <v-text-field v-model="title" label="Čo si prečítal" placeholder="napr. Čísla 5 – 8" />
        <v-textarea v-model="note" label="Poznámka (nepovinné)" rows="2" auto-grow />
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" rounded="0" @click="open = false">Zrušiť</v-btn>
        <v-btn color="#111" variant="flat" rounded="0" :disabled="!canSave" @click="save">
          Uložiť
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.entry-dialog {
  padding: 8px;
}

.entry-dialog__title {
  font: 800 22px var(--kd-font-heading);
}
</style>
