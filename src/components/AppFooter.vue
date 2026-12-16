<script setup lang="ts">
import { navLinks } from '@/data/navigation'

const year = new Date().getFullYear()
const repoUrl = 'https://github.com/koshiiii/komiksovydennik'

const projectLinks = [
  { href: repoUrl, label: 'Zdrojový kód' },
  { href: `${repoUrl}/issues`, label: 'Nahlásiť chybu' },
  { href: `${repoUrl}/commits/main`, label: 'História zmien' },
]
</script>

<template>
  <footer class="app-footer">
    <div class="app-footer__inner kd-container">
      <section class="app-footer__brand">
        <RouterLink to="/" class="app-footer__logo" aria-label="Komiksový denník – domov">
          <svg class="app-footer__mark" viewBox="0 0 40 40" aria-hidden="true">
            <path d="M4 6h32v22H18l-8 8v-8H4z" fill="#111" />
            <path d="M11 13h18M11 19h12" stroke="#ffd23f" stroke-width="3" stroke-linecap="round" />
          </svg>
          <span class="app-footer__wordmark">
            <span>Komiksový</span>
            <span>denník</span>
          </span>
        </RouterLink>
        <p class="app-footer__copyright">
          Všetok obsah © {{ year }} Komiksový denník, Tomáš Kosorin. Názvy komiksov a postáv sú
          ochranné známky ich príslušných vlastníkov. Všetky práva vyhradené.
        </p>
      </section>

      <nav class="app-footer__column" aria-label="Navigácia v päte">
        <ul class="app-footer__list">
          <li v-for="link in navLinks" :key="link.to">
            <RouterLink :to="link.to" class="app-footer__link">{{ link.label }}</RouterLink>
          </li>
        </ul>
      </nav>

      <nav class="app-footer__column" aria-label="O projekte">
        <ul class="app-footer__list">
          <li v-for="link in projectLinks" :key="link.href">
            <a :href="link.href" class="app-footer__link" target="_blank" rel="noopener">
              {{ link.label }}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  margin-top: auto;
  background: #f2f2f2;
  color: #333;
}

.app-footer__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr);
  padding-top: 24px;
  padding-bottom: 24px;
}

.app-footer__brand {
  padding: 12px 32px 12px 0;
}

.app-footer__logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--kd-black);
}

.app-footer__mark {
  width: 40px;
  height: 40px;
}

.app-footer__wordmark {
  display: flex;
  flex-direction: column;
  font: 24px/0.9 var(--kd-font-comic);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.app-footer__copyright {
  margin: 16px 0 0;
  max-width: 230px;
  font-size: 13px;
  line-height: 1.55;
}

.app-footer__column {
  padding: 12px 24px;
  border-left: 1px solid #d4d4d4;
}

.app-footer__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.app-footer__link {
  display: inline-block;
  padding: 3px 0;
  font-size: 15px;
  letter-spacing: 0.6px;
  text-decoration: none;
  color: #444;
}

.app-footer__link:hover,
.app-footer__link.router-link-exact-active {
  color: var(--kd-black);
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (max-width: 700px) {
  .app-footer__inner {
    grid-template-columns: 1fr 1fr;
  }

  .app-footer__brand {
    grid-column: 1 / -1;
    padding-right: 0;
  }

  .app-footer__copyright {
    max-width: none;
  }

  .app-footer__column:nth-of-type(1) {
    border-left: 0;
    padding-left: 0;
  }
}
</style>
