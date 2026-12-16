<script setup lang="ts">
import { computed } from 'vue'
import SectionTitle from '@/components/SectionTitle.vue'
import StatCard from '@/components/StatCard.vue'
import { useComicStats } from '@/composables/useComicStats'
import { useSettingsStore } from '@/stores/settings'

const { issuesRead, finishedCount, diaryCount, averageRating, publishers } = useComicStats()
const settings = useSettingsStore()

const year = new Date().getFullYear()
const goalPercent = computed(() => Math.min(100, (finishedCount.value / settings.yearlyGoal) * 100))
const remaining = computed(() => Math.max(0, settings.yearlyGoal - finishedCount.value))
</script>

<template>
  <div class="stats kd-container">
    <SectionTitle title="štatistiky" level="h1" subtitle="Ako ti ide čítanie" />

    <div class="stats__cards">
      <StatCard :value="issuesRead" label="Prečítaných čísel" icon="mdi-book-open-page-variant" />
      <StatCard :value="finishedCount" label="Dočítaných sérií" icon="mdi-check-decagram" />
      <StatCard :value="averageRating" label="Priemerné hodnotenie" icon="mdi-star" />
      <StatCard :value="diaryCount" label="Záznamov v denníku" icon="mdi-notebook-outline" />
    </div>

    <div class="stats__panels">
      <section class="stats__panel">
        <h2 class="stats__heading">Cieľ na rok {{ year }}</h2>
        <div class="stats__goal">
          <v-progress-circular
            :model-value="goalPercent"
            size="150"
            width="14"
            color="#e3262f"
            bg-color="#e2e2e2"
          >
            <span class="stats__goal-value">{{ finishedCount }}/{{ settings.yearlyGoal }}</span>
          </v-progress-circular>
          <p class="stats__goal-text">
            <template v-if="remaining > 0">
              Ešte <strong>{{ remaining }}</strong> dočítaných sérií a máš splnený cieľ.
            </template>
            <template v-else>Cieľ je splnený, gratulujem!</template>
          </p>
        </div>
        <v-slider
          v-model="settings.yearlyGoal"
          class="stats__slider"
          label="Môj cieľ"
          :min="1"
          :max="50"
          :step="1"
          thumb-label
          color="#111"
          hide-details
        />
      </section>

      <section class="stats__panel">
        <h2 class="stats__heading">Komiksy podľa vydavateľa</h2>
        <ul class="stats__bars">
          <li v-for="publisher in publishers" :key="publisher.name" class="stats__bar-row">
            <span class="stats__bar-label">{{ publisher.name }}</span>
            <span class="stats__bar-track">
              <span class="stats__bar" :style="{ width: publisher.width }"></span>
            </span>
            <span class="stats__bar-count">{{ publisher.count }}</span>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.stats {
  padding-bottom: 64px;
}

.stats__cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}

.stats__panels {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.stats__panel {
  padding: 28px;
  background: var(--kd-gray-50);
}

.stats__heading {
  margin: 0 0 20px;
  font: 800 24px var(--kd-font-heading);
}

.stats__goal {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
}

.stats__goal-value {
  font: 34px var(--kd-font-comic);
  letter-spacing: 1px;
  color: var(--kd-black);
}

.stats__goal-text {
  flex: 1 1 160px;
  margin: 0;
  font-size: 16px;
  line-height: 1.5;
}

.stats__slider {
  margin-top: 24px;
}

.stats__bars {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stats__bar-row {
  display: grid;
  grid-template-columns: 96px 1fr 24px;
  align-items: center;
  gap: 12px;
}

.stats__bar-label {
  font: 700 13px var(--kd-font-heading);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.stats__bar-track {
  height: 16px;
  background: var(--kd-gray-200);
}

.stats__bar {
  display: block;
  height: 100%;
  background: var(--kd-black);
}

.stats__bar-count {
  font-weight: 700;
  text-align: right;
}
</style>
