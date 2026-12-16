<script setup lang="ts">
import { ref } from 'vue'
import { navLinks } from '@/data/navigation'
import SearchDialog from './SearchDialog.vue'

const menuOpen = ref(false)
const searchOpen = ref(false)
</script>

<template>
  <header class="app-header kd-container">
    <RouterLink to="/" class="app-header__logo" aria-label="Komiksový denník – domov">
      <svg class="app-header__mark" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M4 6h32v22H18l-8 8v-8H4z" fill="#111" />
        <path d="M11 13h18M11 19h12" stroke="#ffd23f" stroke-width="3" stroke-linecap="round" />
      </svg>
      <span class="app-header__wordmark">
        <span>Komiksový</span>
        <span>denník</span>
      </span>
    </RouterLink>

    <nav
      class="app-header__nav"
      :class="{ 'app-header__nav--open': menuOpen }"
      aria-label="Hlavná navigácia"
    >
      <RouterLink
        v-for="link in navLinks"
        :key="link.to"
        :to="link.to"
        class="app-header__link"
        @click="menuOpen = false"
      >
        {{ link.label }}
      </RouterLink>
    </nav>

    <div class="app-header__actions">
      <v-btn
        icon="mdi-magnify"
        variant="text"
        density="comfortable"
        aria-label="Hľadať"
        @click="searchOpen = true"
      />
      <v-btn
        class="app-header__burger"
        :icon="menuOpen ? 'mdi-close' : 'mdi-menu'"
        variant="text"
        density="comfortable"
        :aria-expanded="menuOpen"
        aria-label="Menu"
        @click="menuOpen = !menuOpen"
      />
    </div>

    <SearchDialog v-model="searchOpen" />
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  gap: 40px;
  min-height: 66px;
  background: var(--kd-white);
  position: relative;
}

.app-header__logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--kd-black);
}

.app-header__mark {
  width: 38px;
  height: 38px;
}

.app-header__wordmark {
  display: flex;
  flex-direction: column;
  font: 22px/0.9 var(--kd-font-comic);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.app-header__nav {
  display: flex;
  flex-grow: 1;
  gap: 8px;
}

.app-header__link {
  padding: 10px 14px;
  font: 500 15px var(--kd-font-heading);
  letter-spacing: 1.2px;
  text-transform: uppercase;
  text-decoration: none;
  color: #333;
  border-bottom: 3px solid transparent;
}

.app-header__link:hover {
  color: var(--kd-black);
}

.app-header__link.router-link-exact-active {
  color: var(--kd-black);
  border-bottom-color: var(--kd-accent);
}

.app-header__actions {
  display: flex;
  margin-left: auto;
}

.app-header__burger {
  display: none;
}

@media (max-width: 900px) {
  .app-header {
    gap: 16px;
  }

  .app-header__burger {
    display: inline-flex;
  }

  .app-header__nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 10;
    flex-direction: column;
    gap: 0;
    padding: 8px 16px 16px;
    background: var(--kd-white);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
  }

  .app-header__nav--open {
    display: flex;
  }
}
</style>
