import { ref } from 'vue'
import { defineStore } from 'pinia'

// Nastavenia používateľa – zatiaľ len ročný cieľ dočítaných sérií
export const useSettingsStore = defineStore(
  'settings',
  () => {
    const yearlyGoal = ref(10)

    return { yearlyGoal }
  },
  { persist: { key: 'komiksovy-dennik:settings' } },
)
