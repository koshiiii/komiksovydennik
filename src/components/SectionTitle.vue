<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    level?: 'h1' | 'h2'
  }>(),
  { subtitle: '', level: 'h2' },
)
</script>

<template>
  <div class="section-title">
    <component :is="level" class="section-title__heading">{{ title }}</component>
    <p v-if="subtitle" class="section-title__subtitle">{{ subtitle }}</p>
  </div>
</template>

<style scoped>
.section-title {
  text-align: center;
  padding: 40px 0 24px;
}

.section-title__heading {
  margin: 0;
  font: 800 60px/1 var(--kd-font-heading);
  color: var(--kd-black);
  letter-spacing: -0.5px;
}

.section-title__subtitle {
  margin: 12px 0 0;
  font-size: 16px;
  color: var(--kd-gray-500);
}

@media (max-width: 700px) {
  .section-title__heading {
    font-size: 42px;
  }
}
</style>
