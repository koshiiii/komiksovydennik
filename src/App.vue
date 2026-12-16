<script setup lang="ts">
import { watchEffect } from 'vue'
import { useTheme } from 'vuetify'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useNotifyStore } from '@/stores/notify'
import { useSettingsStore } from '@/stores/settings'

const notify = useNotifyStore()
const settings = useSettingsStore()
const theme = useTheme()

watchEffect(() => {
  theme.change(settings.theme)
  document.documentElement.dataset.theme = settings.theme
})
</script>

<template>
  <v-app>
    <div class="kd-page">
      <AppHeader />
      <main class="kd-main">
        <RouterView />
      </main>
      <AppFooter />
    </div>

    <v-snackbar v-model="notify.visible" :timeout="2500" color="#111" rounded="0">
      {{ notify.message }}
    </v-snackbar>
  </v-app>
</template>

<style scoped>
.kd-main {
  flex-grow: 1;
}
</style>
