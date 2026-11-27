<script setup>
import { ref, computed } from 'vue'
import { projects, tagLabels, profile, filterKeys } from '../data/site.js'
import { t, state } from '../store.js'
import ProjectThumb from './ProjectThumb.vue'
import { projectPath } from '../router.js'

// Sadece en az bir projesi olan filtreler gösterilir
const filters = filterKeys.filter((f) => f === 'all' || projects.some((p) => p.tags.includes(f)))
const active = ref('all')
const count = (f) => (f === 'all' ? projects.length : projects.filter((p) => p.tags.includes(f)).length)
const list = computed(() => (active.value === 'all' ? projects : projects.filter((p) => p.tags.includes(active.value))))

// Kod kartı: profildeki bilgilerden otomatik oluşur
// "Sena Kaya" → değişken adı "sena", dosya adı "sena.py"
const varName = computed(() => profile.name.split(' ')[0].toLocaleLowerCase('tr')
  .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u'))
const base = computed(() => t.value.location.replace(/,\s*(Türkiye|Turkey)$/i, ', TR'))
</script>

<template>
  <section id="work" class="container section">
    <div class="work-head">
      <div class="work-intro reveal">
        <p class="eyebrow"><i class="dot-accent"></i>{{ t.nav.work }}</p>
        <h2 class="h-section">{{ t.allProjects }}</h2>
        <p class="body-text work-text">{{ t.projectsIntro(projects.length) }}</p>
        <p v-if="t.projectsNote" class="work-note">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M12 2a6 6 0 0 0-6 6v3.6L4.3 15a1 1 0 0 0 .9 1.5h13.6a1 1 0 0 0 .9-1.5L18 11.6V8a6 6 0 0 0-6-6Zm-2.6 16a2.7 2.7 0 0 0 5.2 0H9.4Z"/></svg>
          <span>{{ t.projectsNote[0] }} <span class="grad-text rev">{{ t.projectsNote[1] }}</span>{{ /^[.,!?]/.test(t.projectsNote[2]) ? '' : ' ' }}{{ t.projectsNote[2] }}</span>
        </p>
      </div>

      <div class="code-card reveal" aria-hidden="true">
        <div class="code-top">
          <span class="code-dots"><i></i><i></i><i></i></span>
          <span class="code-file">{{ varName }}.py</span>
          <span class="code-branch">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M6 7.2v9.6M18 10.2c0 4-6 3-11 6.6"/></svg>
            main
          </span>
        </div>
<pre class="code-body">{{ varName }} = <span class="c-c">Developer</span>(
    name=<span class="c-s">"{{ profile.name }}"</span>,
    role=<span class="c-s">"{{ t.role }}"</span>,
    base=<span class="c-s">"{{ base }}"</span>,
    projects=<span class="c-n">{{ projects.length }}</span>,
    stack=[<template v-for="(s, i) in profile.stack" :key="s"><span class="c-s">"{{ s }}"</span><template v-if="i < profile.stack.length - 1">, </template></template>],
)<span class="c-cursor"></span></pre>
        <div class="code-foot">
          <span>Python 3.12 · UTF-8</span>
          <span class="code-ok"><i class="dot-live"></i>{{ t.build }}</span>
        </div>
      </div>
    </div>

    <div class="filters reveal" role="tablist">
      <button
        v-for="f in filters" :key="f" role="tab" :aria-selected="active === f"
        class="filter" :class="{ active: active === f }" @click="active = f"
      >
        {{ t.filters[f] }} <span class="count">{{ count(f) }}</span>
      </button>
    </div>

    <TransitionGroup name="grid" tag="div" class="grid">
      <router-link v-for="p in list" :key="p.slug" :to="projectPath(p.slug, state.lang)" class="card project">
        <ProjectThumb :slug="p.slug" :title="p.title[state.lang]" />
        <div class="project-body">
          <div v-if="p.year" class="meta"><span>{{ p.year }}</span></div>
          <h3>{{ p.title[state.lang] }}</h3>
          <p class="muted">{{ p.desc[state.lang] }}</p>
          <div class="tags">
            <span v-for="tag in p.tags" :key="tag" class="tag">{{ tagLabels[state.lang][tag] }}</span>
          </div>
        </div>
      </router-link>
    </TransitionGroup>
  </section>
</template>
