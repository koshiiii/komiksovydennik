<script setup lang="ts">
import { computed, ref } from 'vue'
import ComicCover from './ComicCover.vue'
import { STATUS_LABELS, type ComicFormData } from '@/types/comic'
import { inkFor } from '@/stores/comics'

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

const form = defineModel<ComicFormData>({ required: true })

const formRef = ref()
const fileInput = ref<HTMLInputElement | null>(null)
const uploadError = ref('')

const hasUploadedImage = computed(() => !!form.value.coverUrl?.startsWith('data:'))

async function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return

  if (!file.type.startsWith('image/')) {
    uploadError.value = 'Vyber súbor s obrázkom'
    return
  }

  uploadError.value = ''
  form.value.coverUrl = await resizeImage(file)
}

function removeImage() {
  form.value.coverUrl = ''
}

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

const required = (value: unknown) => !!value || 'Toto pole je povinné'
const positiveNumber = (value: number) => value > 0 || 'Zadaj číslo väčšie ako 0'

async function onSubmit() {
  const { valid } = await formRef.value.validate()
  if (valid) emit('submit')
}

function resizeImage(file: File, maxWidth = 400): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = () => {
      const image = new Image()

      image.onload = () => {
        const scale = Math.min(1, maxWidth / image.width)
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(image.width * scale)
        canvas.height = Math.round(image.height * scale)
        canvas.getContext('2d')?.drawImage(image, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.8))
      }

      image.onerror = reject
      image.src = reader.result as string
    }

    reader.onerror = reject
    reader.readAsDataURL(file)
  })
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
      <div class="comic-form__image">
        <span class="comic-form__label">Obálka (nepovinné)</span>
        <div class="comic-form__image-actions">
          <v-btn
            variant="outlined"
            rounded="0"
            prepend-icon="mdi-image-plus"
            @click="fileInput?.click()"
          >
            {{ hasUploadedImage ? 'Zmeniť obrázok' : 'Nahrať obrázok' }}
          </v-btn>
          <v-btn
            v-if="form.coverUrl"
            variant="text"
            rounded="0"
            prepend-icon="mdi-close"
            @click="removeImage"
          >
            Odstrániť obálku
          </v-btn>
        </div>
        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          class="kd-visually-hidden"
          aria-label="Nahrať obrázok obálky"
          @change="onFileChange"
        />
        <p v-if="uploadError" class="comic-form__error">{{ uploadError }}</p>
      </div>

      <v-text-field
        v-if="!hasUploadedImage"
        v-model="form.coverUrl"
        label="alebo odkaz na obrázok z internetu"
      />

      <div class="comic-form__color">
        <label for="comic-color">Farba obálky</label>
        <input id="comic-color" v-model="form.color" type="color" />
      </div>

      <div class="comic-form__actions">
        <v-btn type="submit" color="primary" rounded="0" size="large">{{ submitLabel }}</v-btn>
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

.comic-form__image {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}

.comic-form__label {
  font-size: 15px;
}

.comic-form__image-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.comic-form__error {
  margin: 0;
  font-size: 14px;
  color: var(--kd-accent);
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
