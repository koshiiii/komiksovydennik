<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="app-footer kd-container">
    <div class="app-footer__brand">Komiksový denník</div>
    <p class="app-footer__text">
      Zápočtový projekt z predmetu Frontendové technológie, UKF Nitra · Tomáš Kosorin · {{ year }}
    </p>
  </footer>
</template>

<style scoped>
.app-footer {
  margin-top: auto;
  padding-top: 32px;
  padding-bottom: 32px;
  background: var(--kd-black);
  color: #d6d6d6;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.app-footer__brand {
  font: 26px var(--kd-font-comic);
  letter-spacing: 1px;
  color: var(--kd-yellow);
}

.app-footer__text {
  margin: 0;
  font-size: 14px;
}
</style>
