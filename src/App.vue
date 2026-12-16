<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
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
  </v-app>
</template>

<style scoped>
.kd-main {
  flex-grow: 1;
}
</style>
