<script setup lang="ts">
import { computed, ref } from 'vue'
import ComicCover from './ComicCover.vue'
import { STATUS_LABELS } from '@/data/comics'
import { inkFor, type ComicFormData } from '@/stores/comics'

withDefaults(
  defineProps<{
    submitLabel?: string
  }>(),
  { submitLabel: 'Uložiť' },
)

const emit = defineEmits<{
  submit: []
  cancel: []
}>()

// v-model – údaje formulára patria rodičovi (stránke)
const form = defineModel<ComicFormData>({ required: true })

const formRef = ref()

// Náhľad obálky sa mení počas písania
const preview = computed(() => ({
  ...form.value,
  id: 'nahlad',
  readIssues: 0,
  rating: 0,
  ink: inkFor(form.value.color),
}))

const publishers = ['Image', 'DC', 'Marvel', 'Vertigo', 'Dark Horse', 'Pantheon']
const units = ['čísel', 'zväzkov']
const statuses = Object.entries(STATUS_LABELS).map(([value, title]) => ({ value, title }))

// Pravidlá validácie (Vuetify): vrátia true alebo text chyby
const required = (value: unknown) => !!value || 'Toto pole je povinné'
const positiveNumber = (value: number) => value > 0 || 'Zadaj číslo väčšie ako 0'

async function onSubmit() {
  const { valid } = await formRef.value.validate()
  if (valid) emit('submit')
}
</script>

<template>
  <v-form ref="formRef" class="comic-form" @submit.prevent="onSubmit">
    <div class="comic-form__fields">
      <v-text-field v-model="form.title" label="Názov komiksu" :rules="[required]" />
      <v-text-field v-model="form.authors" label="Autori" :rules="[required]" />

      <div class="comic-form__row">
        <v-combobox
          v-model="form.publisher"
          :items="publishers"
          label="Vydavateľ"
          :rules="[required]"
        />
        <v-text-field v-model.number="form.year" label="Rok vydania" type="number" />
      </div>

      <div class="comic-form__row">
        <v-text-field
          v-model.number="form.totalIssues"
          label="Počet"
          type="number"
          :rules="[positiveNumber]"
        />
        <v-select v-model="form.unit" :items="units" label="Jednotka" />
      </div>

      <v-select v-model="form.status" :items="statuses" label="Stav čítania" />
      <v-textarea v-model="form.tagline" label="Krátky popis" rows="2" auto-grow />
      <v-text-field v-model="form.coverUrl" label="Odkaz na obálku (nepovinné)" />

      <div class="comic-form__color">
        <label for="comic-color">Farba obálky</label>
        <input id="comic-color" v-model="form.color" type="color" />
      </div>

      <div class="comic-form__actions">
        <v-btn type="submit" color="#111" rounded="0" size="large">{{ submitLabel }}</v-btn>
        <v-btn variant="text" rounded="0" size="large" @click="emit('cancel')">Zrušiť</v-btn>
      </div>
    </div>

    <div class="comic-form__preview">
      <ComicCover :comic="preview" />
    </div>
  </v-form>
</template>

<style scoped>
.comic-form {
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
}

.comic-form__fields {
  flex: 1 1 420px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.comic-form__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.comic-form__color {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  font-size: 15px;
}

.comic-form__color input {
  width: 64px;
  height: 44px;
  border: 1px solid var(--kd-gray-200);
  background: none;
  cursor: pointer;
}

.comic-form__actions {
  display: flex;
  gap: 12px;
}

.comic-form__preview {
  flex: 0 1 240px;
}
</style>
