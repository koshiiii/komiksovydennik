<script setup lang="ts">
export interface FilterTab {
  value: string
  label: string
}

defineProps<{
  tabs: FilterTab[]
  label: string
}>()

// v-model – rodič dostane vybranú hodnotu
const model = defineModel<string>({ required: true })
</script>

<template>
  <div class="filter-tabs" role="group" :aria-label="label">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      type="button"
      class="filter-tabs__tab"
      :class="{ 'filter-tabs__tab--active': model === tab.value }"
      :aria-pressed="model === tab.value"
      @click="model = tab.value"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<style scoped>
.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px 10px;
  padding: 0 0 28px;
}

.filter-tabs__tab {
  min-height: 32px;
  padding: 6px 30px;
  border: 1px solid transparent;
  background: transparent;
  font: 700 13px var(--kd-font-heading);
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #333;
  cursor: pointer;
}

.filter-tabs__tab:hover {
  color: var(--kd-black);
  border-color: var(--kd-gray-200);
}

.filter-tabs__tab--active {
  border-color: var(--kd-black);
  color: var(--kd-black);
}
</style>
