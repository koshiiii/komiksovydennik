<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    text?: string
    icon?: string
  }>(),
  { text: '', icon: 'mdi-book-open-blank-variant' },
)
</script>

<template>
  <div class="empty-state">
    <v-icon :icon="icon" size="48" class="empty-state__icon" />
    <p class="empty-state__title">{{ title }}</p>
    <p v-if="text" class="empty-state__text">{{ text }}</p>
    <!-- sem môže rodič vložiť napr. tlačidlo -->
    <slot />
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 48px 16px;
  text-align: center;
  background: var(--kd-gray-50);
}

.empty-state__icon {
  color: #9a9a9a;
}

.empty-state__title {
  margin: 0;
  font: 700 18px var(--kd-font-heading);
}

.empty-state__text {
  margin: 0 0 8px;
  color: var(--kd-gray-500);
}
</style>
