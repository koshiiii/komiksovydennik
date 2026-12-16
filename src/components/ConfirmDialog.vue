<script setup lang="ts">
defineProps<{
  title: string
  text: string
  confirmLabel?: string
}>()

const emit = defineEmits<{
  confirm: []
}>()

// v-model – či je dialóg otvorený
const open = defineModel<boolean>({ default: false })

function confirm() {
  emit('confirm')
  open.value = false
}
</script>

<template>
  <v-dialog v-model="open" max-width="440">
    <v-card rounded="0" class="confirm-dialog">
      <v-card-title class="confirm-dialog__title">{{ title }}</v-card-title>
      <v-card-text>{{ text }}</v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" rounded="0" @click="open = false">Zrušiť</v-btn>
        <v-btn color="#e3262f" variant="flat" rounded="0" @click="confirm">
          {{ confirmLabel ?? 'Zmazať' }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.confirm-dialog {
  padding: 8px;
}

.confirm-dialog__title {
  font: 800 22px var(--kd-font-heading);
}
</style>
