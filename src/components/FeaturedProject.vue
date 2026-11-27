<script setup>
import { computed } from 'vue'
import { featured, tagLabels } from '../data/site.js'
import { details } from '../data/details.js'
import { t, state } from '../store.js'
import ImageSlider from './ImageSlider.vue'
import { projectPath } from '../router.js'

// Canlı site linkinde gösterilecek alan adı (https://artlinetrafik.com/ → artlinetrafik.com)
const domain = computed(() => featured.live ? featured.live.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : '')
const imgCount = computed(() => details[featured.slug]?.img || 1)
const panelLabel = computed(() => (state.lang === 'tr' ? 'Yönetim paneli' : 'Admin panel'))
</script>

<template>
  <section class="container section">
    <article class="featured reveal">
      <div class="featured-body">
        <div class="featured-pills">
          <span class="pill-label"><i class="dot-accent"></i>{{ t.featuredBadge }}</span>
          <span v-for="tag in featured.tags.filter((x) => ['live', 'personal', 'volunteer'].includes(x))" :key="tag" class="pill-soft">{{ tagLabels[state.lang][tag] }}</span>
        </div>
        <h2 class="featured-title">{{ featured.title }}</h2>
        <p class="featured-desc">{{ featured.desc[state.lang] }}</p>

        <div class="featured-actions">
          <router-link :to="projectPath(featured.slug, state.lang)" class="btn-white">
            {{ t.viewProject }}
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
          </router-link>

          <a v-if="featured.live" :href="featured.live" target="_blank" rel="noopener" class="btn-dark link-pill">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>
            {{ domain }}
            <svg class="arrow" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>
          </a>

          <a v-if="featured.panel" :href="featured.panel" target="_blank" rel="noopener" class="icon-circle" :aria-label="panelLabel" :title="panelLabel">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="9" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="5" rx="1.5"/><rect x="13.5" y="11" width="7.5" height="10" rx="1.5"/><rect x="3" y="15" width="7.5" height="6" rx="1.5"/></svg>
          </a>

          <a v-if="featured.github" :href="featured.github" target="_blank" rel="noopener" class="icon-circle" aria-label="GitHub" title="GitHub">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 .5 12.3c0 5.2 3.3 9.6 7.9 11.2.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.6-3.9-1.6-.5-1.4-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0C17.6 4.7 18.6 5 18.6 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.7 5.6-5.3 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6a11.6 11.6 0 0 0 7.9-11.2A11.5 11.5 0 0 0 12 .5Z"/></svg>
          </a>
        </div>
      </div>

      <div class="featured-media">
        <ImageSlider :slug="featured.slug" :title="featured.title" :count="imgCount" />
      </div>
    </article>
  </section>
</template>
