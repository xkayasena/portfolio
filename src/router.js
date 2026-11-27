import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './views/HomePage.vue'
import ProjectPage from './views/ProjectPage.vue'
import { details } from './data/details.js'

//   /                      → Türkçe ana sayfa
//   /en/                   → İngilizce ana sayfa
//   /projeler/<slug>/      → Türkçe proje detayı
//   /en/projects/<slug>/   → İngilizce proje detayı
const validSlug = (to) => (details[to.params.slug] ? true : { path: to.meta.lang === 'en' ? '/en/' : '/' })

const routes = [
  { path: '/', name: 'home-tr', component: HomePage, meta: { lang: 'tr' } },
  { path: '/en/', name: 'home-en', component: HomePage, meta: { lang: 'en' } },
  { path: '/projeler/:slug/', name: 'project-tr', component: ProjectPage, meta: { lang: 'tr' }, beforeEnter: validSlug },
  { path: '/en/projects/:slug/', name: 'project-en', component: ProjectPage, meta: { lang: 'en' }, beforeEnter: validSlug },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) {
      // Sayfa değiştiyse içerik render olana kadar kısa bekle
      return new Promise((resolve) => setTimeout(() => resolve({ el: to.hash, top: 90, behavior: 'smooth' }), to.path === from.path ? 0 : 120))
    }
    return { top: 0 }
  },
})

// Yardımcılar: dile göre adres üret
export const homePath = (lang) => (lang === 'en' ? '/en/' : '/')
export const projectPath = (slug, lang) => (lang === 'en' ? `/en/projects/${slug}/` : `/projeler/${slug}/`)
