import { reactive, computed, watchEffect } from 'vue'
import { ui } from './data/site.js'

function initial(key, fallback) {
  try { return localStorage.getItem(key) || fallback } catch { return fallback }
}

const prefersLight = typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)').matches

// Dil artık adresten gelir (/en/... → İngilizce); router.js içinde ayarlanır.
export const state = reactive({
  lang: location.pathname.replace(import.meta.env.BASE_URL, '/').startsWith('/en') ? 'en' : 'tr',
  theme: initial('theme', prefersLight ? 'light' : 'dark'),
})

export const t = computed(() => ui[state.lang])

export function toggleTheme() { state.theme = state.theme === 'dark' ? 'light' : 'dark' }

watchEffect(() => {
  document.documentElement.lang = state.lang
  document.documentElement.dataset.theme = state.theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', state.theme === 'dark' ? '#0d0e12' : '#f6f6f3')
  try { localStorage.setItem('theme', state.theme) } catch {}
})
