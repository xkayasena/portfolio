<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { profile } from '../data/site.js'
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { t, state, toggleTheme } from '../store.js'
import { homePath, projectPath } from '../router.js'

const logo = import.meta.env.BASE_URL + 'favicon.svg'
const route = useRoute()
const router = useRouter()
const home = computed(() => homePath(state.lang))
// Dil değiştir: aynı sayfanın diğer dildeki adresine git
function toggleLang() {
  const lang = state.lang === 'tr' ? 'en' : 'tr'
  const to = route.params.slug ? projectPath(route.params.slug, lang) : homePath(lang)
  router.push({ path: to, hash: route.hash })
}

const progress = ref(0)
const open = ref(false)
const onScroll = () => {
  const h = document.documentElement.scrollHeight - window.innerHeight
  progress.value = h > 0 ? Math.min(1, window.scrollY / h) : 0
}
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="nav-wrap">
    <div class="nav-pill">
      <router-link :to="home" class="brand" @click="open = false">
        <img :src="logo" class="brand-logo" alt="" aria-hidden="true" />
        <span class="brand-name">{{ profile.name }}</span>
      </router-link>

      <nav class="nav-links" :class="{ open }" aria-label="Ana menü">
        <router-link :to="{ path: home, hash: '#work' }" @click="open = false">{{ t.nav.work }}</router-link>
        <router-link :to="{ path: home, hash: '#about' }" @click="open = false">{{ t.nav.about }}</router-link>
        <a href="#contact" @click="open = false">{{ t.nav.contact }}</a>
        <a href="#contact" class="btn-white mobile-only" @click="open = false">{{ t.cta }}</a>
      </nav>

      <div class="nav-actions">
        <button class="circle-btn" @click="toggleTheme" aria-label="Tema değiştir">
          <svg v-if="state.theme === 'dark'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
          <svg v-else viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>
        </button>
        <button class="circle-btn lang" @click="toggleLang" :aria-label="'Language'">{{ state.lang.toUpperCase() }}</button>
        <a href="#contact" class="btn-white desktop-only">{{ t.cta }}</a>
        <button class="circle-btn menu-btn" @click="open = !open" :aria-expanded="open" aria-label="Menü">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path v-if="!open" d="M4 8h16M4 16h16"/><path v-else d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
      </div>

      <span class="progress" :style="{ transform: `scaleX(${progress})` }" aria-hidden="true"></span>
    </div>
  </header>
</template>
