<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    read: number
    total: number
    unit?: string
    compact?: boolean
  }>(),
  { unit: 'čísel', compact: false },
)

const percent = computed(() => (props.total > 0 ? Math.round((props.read / props.total) * 100) : 0))
</script>

<template>
  <div class="reading-progress" :class="{ 'reading-progress--compact': compact }">
    <div class="reading-progress__label">
      <span class="reading-progress__numbers">{{ read }} / {{ total }}</span>
      <span class="reading-progress__unit">{{ unit }} · {{ percent }} %</span>
    </div>
    <div
      class="reading-progress__track"
      role="progressbar"
      :aria-valuenow="read"
      aria-valuemin="0"
      :aria-valuemax="total"
      :aria-label="`Prečítané ${read} z ${total} ${unit}`"
    >
      <div class="reading-progress__bar" :style="{ width: `${percent}%` }"></div>
    </div>
  </div>
</template>

<style scoped>
.reading-progress__label {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 8px;
}

.reading-progress__numbers {
  font: 38px/1 var(--kd-font-comic);
  letter-spacing: 1px;
}

.reading-progress__unit {
  font-size: 14px;
  color: var(--kd-gray-500);
}

.reading-progress__track {
  height: 10px;
  background: var(--kd-gray-200);
  overflow: hidden;
}

.reading-progress__bar {
  height: 100%;
  background: var(--kd-accent);
}

.reading-progress--compact .reading-progress__label {
  margin-bottom: 4px;
}

.reading-progress--compact .reading-progress__numbers {
  font: 600 13px var(--kd-font-body);
  letter-spacing: 0;
}

.reading-progress--compact .reading-progress__unit {
  font-size: 13px;
}

.reading-progress--compact .reading-progress__track {
  height: 4px;
}
</style>
