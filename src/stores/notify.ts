import { ref } from 'vue'
import { defineStore } from 'pinia'

// Krátke oznámenia dole na obrazovke (napr. „Komiks bol pridaný“)
export const useNotifyStore = defineStore('notify', () => {
  const message = ref('')
  const visible = ref(false)

  function show(text: string) {
    message.value = text
    visible.value = true
  }

  return { message, visible, show }
})
