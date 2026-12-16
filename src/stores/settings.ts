import { ref } from 'vue'
import { defineStore } from 'pinia'

export type ThemeName = 'light' | 'dark'

export const useSettingsStore = defineStore(
  'settings',
  () => {
    const yearlyGoal = ref(10)
    const theme = ref<ThemeName>('light')

    function toggleTheme() {
      theme.value = theme.value === 'light' ? 'dark' : 'light'
    }

    return { yearlyGoal, theme, toggleTheme }
  },
  { persist: { key: 'komiksovy-dennik:settings' } },
)
