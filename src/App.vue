<script setup>
import { onMounted } from 'vue'
import TopBar from './components/TopBar.vue'
import ContactSection from './components/ContactSection.vue'
import { t } from './store.js'

// Kaydırınca yumuşak belirme animasyonu (sayfa değişince yeni öğeleri de yakalar)
onMounted(() => {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
  }, { threshold: 0.12 })
  const scan = () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el))
  scan()
  new MutationObserver(scan).observe(document.getElementById('main'), { childList: true, subtree: true })
})
</script>

<template>
  <span id="top"></span>
  <a class="skip" href="#main">{{ t.skip }}</a>
  <div class="bg-aurora" aria-hidden="true"></div>
  <div class="bg-grain" aria-hidden="true"></div>
  <TopBar />
  <main id="main">
    <router-view :key="$route.fullPath.split('#')[0]" />
    <ContactSection />
  </main>
</template>
