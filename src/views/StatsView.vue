<script setup lang="ts">
import { computed } from 'vue'
import SectionTitle from '@/components/SectionTitle.vue'
import StatCard from '@/components/StatCard.vue'
import { storeToRefs } from 'pinia'
import { useComicsStore } from '@/stores/comics'

const comicsStore = useComicsStore()
const { comics, issuesRead } = storeToRefs(comicsStore)

const finished = computed(() => comicsStore.byStatus('precitane').length)

const averageRating = computed(() => {
  const rated = comics.value.filter((comic) => comic.rating > 0)
  if (rated.length === 0) return '–'
  return (rated.reduce((sum, comic) => sum + comic.rating, 0) / rated.length).toFixed(1)
})

// Počet komiksov podľa vydavateľa – pre jednoduchý stĺpcový graf
const publishers = computed(() => {
  const counts = new Map<string, number>()
  for (const comic of comics.value) {
    counts.set(comic.publisher, (counts.get(comic.publisher) ?? 0) + 1)
  }
  const max = Math.max(1, ...counts.values())
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count, width: `${(count / max) * 100}%` }))
})

// Mesačný cieľ – zatiaľ pevné čísla pre dizajn
const goal = { read: 23, target: 30 }
</script>

<template>
  <div class="stats kd-container">
    <SectionTitle title="štatistiky" level="h1" subtitle="Ako ti ide čítanie" />

    <div class="stats__cards">
      <StatCard :value="issuesRead" label="Prečítaných čísel" icon="mdi-book-open-page-variant" />
      <StatCard :value="finished" label="Dočítaných sérií" icon="mdi-check-decagram" />
      <StatCard :value="averageRating" label="Priemerné hodnotenie" icon="mdi-star" />
      <StatCard value="7" label="Dní čítania za sebou" icon="mdi-fire" />
    </div>

    <div class="stats__panels">
      <section class="stats__panel">
        <h2 class="stats__heading">Cieľ na december</h2>
        <div class="stats__goal">
          <v-progress-circular
            :model-value="(goal.read / goal.target) * 100"
            size="150"
            width="14"
            color="#e3262f"
            bg-color="#e2e2e2"
          >
            <span class="stats__goal-value">{{ goal.read }}/{{ goal.target }}</span>
          </v-progress-circular>
          <p class="stats__goal-text">
            Ešte <strong>{{ goal.target - goal.read }} čísel</strong> a máš splnený mesačný cieľ.
          </p>
        </div>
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
