<template>
  <div class="not-found kd-container">
    <div class="not-found__bubble">
      <span class="not-found__code">404</span>
      <span class="not-found__text">Ups! Táto strana z komiksu chýba.</span>
    </div>
    <v-btn to="/" color="primary" rounded="0" size="large">Späť na prehľad</v-btn>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  padding-top: 80px;
  padding-bottom: 96px;
  text-align: center;
}

.not-found__bubble {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 32px 48px;
  border: 4px solid #111111;
  border-radius: 40px;
  background: var(--kd-yellow);
  color: #111111;
}

.not-found__code {
  font: 120px/0.9 var(--kd-font-comic);
  letter-spacing: 2px;
}

.not-found__text {
  font: 700 18px var(--kd-font-heading);
  text-transform: uppercase;
}
</style>
