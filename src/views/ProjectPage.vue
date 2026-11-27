<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { projects, tagLabels } from '../data/site.js'
import { details, statusLabels } from '../data/details.js'
import { t, state } from '../store.js'
import { homePath, projectPath } from '../router.js'
import ProjectThumb from '../components/ProjectThumb.vue'
import ImageSlider from '../components/ImageSlider.vue'

const route = useRoute()
const slug = computed(() => route.params.slug)
const index = computed(() => projects.findIndex((p) => p.slug === slug.value))
const project = computed(() => projects[index.value])
const d = computed(() => details[slug.value])
// Sonraki proje: listede bir sonraki (sonuncudan sonra başa döner)
const next = computed(() => projects[(index.value + 1) % projects.length])

const lang = computed(() => state.lang)
const dateText = computed(() => {
  if (!d.value.date) return project.value.year ? String(project.value.year) : null
  const [y, m] = d.value.date.split('-').map(Number)
  const s = new Date(y, m - 1, 1).toLocaleDateString(lang.value === 'tr' ? 'tr-TR' : 'en-US', { month: 'long', year: 'numeric' })
  return s.charAt(0).toLocaleUpperCase(lang.value) + s.slice(1)
})
const typeText = computed(() => project.value.tags.filter((x) => !['personal', 'volunteer', 'live'].includes(x)).map((x) => tagLabels[lang.value][x]).join(', '))
const statusText = computed(() => (d.value.status ? statusLabels[lang.value][d.value.status] : null))
const linkLabel = (l) => (typeof l.label === 'string' ? l.label : l.label[lang.value])
</script>

<template>
  <article v-if="project && d" class="project-page container">
    <router-link :to="{ path: homePath(lang), hash: '#work' }" class="back-link reveal">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>
      {{ t.detail.back }}
    </router-link>

    <header class="pp-head reveal">
      <p class="eyebrow"><i class="dot-accent"></i>{{ typeText }}</p>
      <h1 class="pp-title">{{ project.title[lang] }}</h1>
      <p class="lead pp-summary">{{ d.summary[lang] }}</p>
    </header>

    <dl class="pp-meta reveal">
      <div v-if="dateText">
        <dt>{{ t.detail.date }}</dt>
        <dd>{{ dateText }}</dd>
      </div>
      <div>
        <dt>{{ t.detail.type }}</dt>
        <dd>{{ typeText }}</dd>
      </div>
      <div v-if="d.stack.length" class="wide">
        <dt>{{ t.detail.stack }}</dt>
        <dd class="pp-stack"><span v-for="s in d.stack" :key="s">{{ s }}</span></dd>
      </div>
      <div v-if="statusText">
        <dt>{{ t.detail.status }}</dt>
        <dd class="pp-status"><i class="dot-live"></i>{{ statusText }}</dd>
      </div>
    </dl>

    <div class="pp-hero reveal">
      <ImageSlider :slug="project.slug" :title="project.title[lang]" :count="d.img" />
    </div>

    <section class="pp-about" :class="{ single: !d.highlights }">
      <div class="pp-about-main reveal">
        <p class="eyebrow"><i class="dot-accent"></i>{{ t.detail.about }}</p>
        <p class="pp-about-text">{{ d.about[lang] }}</p>
        <p v-if="d.note" class="pp-note">{{ d.note[lang] }}</p>
        <div v-if="d.links" class="pp-links">
          <a v-for="l in d.links" :key="l.url" :href="l.url" target="_blank" rel="noopener" class="btn-dark">{{ linkLabel(l) }} ↗</a>
        </div>
      </div>
      <aside v-if="d.highlights" class="pp-highlights reveal">
        <p class="pp-hl-title">{{ t.detail.highlights }}</p>
        <ul>
          <li v-for="h in d.highlights[lang]" :key="h">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
            <span>{{ h }}</span>
          </li>
        </ul>
      </aside>
    </section>

    <router-link :to="projectPath(next.slug, lang)" class="pp-next reveal">
      <div class="pp-next-thumb"><ProjectThumb :slug="next.slug" :title="next.title[lang]" /></div>
      <div class="pp-next-text">
        <span class="eyebrow"><i class="dot-accent"></i>{{ t.detail.next }}</span>
        <span class="pp-next-title">{{ next.title[lang] }}</span>
      </div>
      <span class="pp-next-arrow" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
      </span>
    </router-link>
  </article>
</template>
