<script setup lang="ts">
defineProps<{
  value: string | number
  label: string
  icon: string
}>()
</script>

<template>
  <div class="stat-card">
    <v-icon :icon="icon" size="28" class="stat-card__icon" />
    <div class="stat-card__value">{{ value }}</div>
    <div class="stat-card__label">{{ label }}</div>
  </div>
</template>

<style scoped>
.stat-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 24px;
  background: var(--kd-gray-50);
  border-top: 4px solid var(--kd-black);
}

.stat-card__icon {
  color: var(--kd-accent);
}

.stat-card__value {
  font: 52px/1 var(--kd-font-comic);
  letter-spacing: 1px;
}

.stat-card__label {
  font: 700 13px var(--kd-font-heading);
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #444;
}
</style>
