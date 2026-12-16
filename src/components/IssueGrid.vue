<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  total: number
  read: number
}>()

const emit = defineEmits<{
  toggle: [issue: number]
}>()

const issues = computed(() =>
  Array.from({ length: props.total }, (_, index) => ({
    number: index + 1,
    isRead: index < props.read,
  })),
)
</script>

<template>
  <ul class="issue-grid" aria-label="Čísla komiksu">
    <li v-for="issue in issues" :key="issue.number">
      <button
        type="button"
        class="issue-grid__issue"
        :class="{ 'issue-grid__issue--read': issue.isRead }"
        :aria-pressed="issue.isRead"
        :aria-label="`Číslo ${issue.number}${issue.isRead ? ', prečítané' : ''}`"
        @click="emit('toggle', issue.number)"
      >
        {{ issue.number }}
      </button>
    </li>
  </ul>
</template>

<style scoped>
.issue-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(40px, 1fr));
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.issue-grid__issue {
  width: 100%;
  height: 40px;
  border: 1px solid var(--kd-gray-200);
  background: var(--kd-white);
  font: 600 12px var(--kd-font-body);
  color: #555;
  cursor: pointer;
}

.issue-grid__issue:hover {
  border-color: var(--kd-black);
}

.issue-grid__issue--read {
  background: var(--kd-black);
  border-color: var(--kd-black);
  color: var(--kd-yellow);
}
</style>
