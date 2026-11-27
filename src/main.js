import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router.js'
import { state } from './store.js'
import { projects } from './data/site.js'
import './style.css'

// Dili adrese göre ayarla, sayfa başlığını güncelle
router.beforeEach((to) => {
  state.lang = to.meta.lang || 'tr'
})
router.afterEach((to) => {
  const p = to.params.slug && projects.find((x) => x.slug === to.params.slug)
  document.title = p ? `${p.title[state.lang]} — Sena Kaya` : 'Sena Kaya — Full Stack Developer'
})

createApp(App).use(router).mount('#app')
