<script setup>
import { ref } from 'vue'
import { profile } from '../data/site.js'
import { t } from '../store.js'
import SocialIcon from './SocialIcon.vue'

const copied = ref(false)
async function copy() {
  try {
    await navigator.clipboard.writeText(profile.email)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = profile.email
    document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove()
  }
  copied.value = true
  setTimeout(() => (copied.value = false), 1800)
}
const year = new Date().getFullYear()
</script>

<template>
  <section id="contact" class="container section">
    <div class="contact-card reveal">
      <p class="eyebrow center"><i class="dot-accent"></i>{{ t.contactEyebrow }}</p>
      <h2 class="contact-title">{{ t.contactTitle[0] }} <span class="grad-text rev">{{ t.contactTitle[1] }}</span></h2>
      <p class="body-text contact-text">{{ t.contactText }}</p>

      <div class="email-row">
        <a :href="`mailto:${profile.email}`" class="btn-white big">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>
          {{ profile.email }}
        </a>
        <button class="btn-dark big" @click="copy">
          <svg v-if="!copied" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>
          <svg v-else viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>
          {{ copied ? t.copied : t.copy }}
        </button>
      </div>

      <div class="contact-socials">
        <a v-for="s in profile.socials" :key="s.key" :href="s.url" target="_blank" rel="noopener" class="social-link">
          <SocialIcon :name="s.key" /> {{ s.label }}
        </a>
      </div>
    </div>
  </section>
  <footer class="container footer">
    <span>© {{ year }} {{ profile.name }}</span>
    <a href="#top">{{ t.backToTop }} ↑</a>
  </footer>
</template>
