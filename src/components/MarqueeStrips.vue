<script setup>
import { computed } from 'vue'
import { projects, skills } from '../data/site.js'
import { state } from '../store.js'
import ProjectThumb from './ProjectThumb.vue'
import { projectPath } from '../router.js'

// Kayan görsel şeridi: proje az olsa da şerit dolsun diye liste en az 12 öğeye tamamlanır
const shots = computed(() => {
  const out = []
  while (out.length < Math.max(12, projects.length)) out.push(...projects)
  return out
})
// Kayan yetenek şeridi (dile göre)
const allSkills = computed(() => skills.flatMap((g) => g.items[state.lang]))
</script>

<template>
  <section class="marquees" aria-label="Projeler ve teknolojiler">
    <div class="marquee shots">
      <div class="track">
        <template v-for="n in 2" :key="n">
          <router-link v-for="(p, i) in shots" :key="p.slug + i + '-' + n" :to="projectPath(p.slug, state.lang)" class="shot"   :aria-hidden="n === 2 || i >= projects.length" :tabindex="n === 2 || i >= projects.length ? -1 : 0" :title="p.title[state.lang]">
            <ProjectThumb :slug="p.slug" :title="p.title[state.lang]" />
          </router-link>
        </template>
      </div>
    </div>

    <div class="marquee words">
      <div class="track reverse">
        <template v-for="n in 2" :key="n">
          <span v-for="s in allSkills" :key="s + n" class="word" :aria-hidden="n === 2">{{ s }}<i class="sep"></i></span>
        </template>
      </div>
    </div>
  </section>
</template>
