import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

// Hash history (#/) – na GitHub Pages funguje aj refresh podstránky bez 404
const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { title: 'Prehľad' } },
    {
      path: '/kniznica',
      name: 'library',
      component: () => import('@/views/LibraryView.vue'),
      meta: { title: 'Knižnica' },
    },
    {
      path: '/pridat',
      name: 'add-comic',
      component: () => import('@/views/AddComicView.vue'),
      meta: { title: 'Pridať komiks' },
    },
    {
      path: '/komiks/:id',
      name: 'comic-detail',
      component: () => import('@/views/ComicDetailView.vue'),
      meta: { title: 'Detail komiksu' },
    },
    {
      path: '/komiks/:id/upravit',
      name: 'edit-comic',
      component: () => import('@/views/EditComicView.vue'),
      meta: { title: 'Upraviť komiks' },
    },
    {
      path: '/dennik',
      name: 'diary',
      component: () => import('@/views/DiaryView.vue'),
      meta: { title: 'Denník' },
    },
    {
      path: '/statistiky',
      name: 'stats',
      component: () => import('@/views/StatsView.vue'),
      meta: { title: 'Štatistiky' },
    },
    {
      path: '/chcem-citat',
      name: 'wishlist',
      component: () => import('@/views/WishlistView.vue'),
      meta: { title: 'Chcem čítať' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: 'Stránka nenájdená' },
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = `${to.meta.title ?? ''} · Komiksový denník`
})

export default router
