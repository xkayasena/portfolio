<script setup>
import { ref, computed } from 'vue'
import { profile } from '../data/site.js'
import { t, state } from '../store.js'

// İlk satır: harf harf "letter-hop" (üzerine gelince zıplar)
const words = computed(() => t.value.headline[0].split(' ').map((w) => [...w]))
const fullTitle = computed(() => t.value.headline.join(' '))

const photoOk = ref(true)
</script>

<template>
  <section class="hero container">
    <div class="avatar reveal">
      <div class="avatar-inner">
        <img v-if="photoOk" :src="profile.photo" :alt="profile.name" @error="photoOk = false" />
        <div v-else class="avatar-fallback">SK</div>
        <span class="dither" aria-hidden="true"></span>
      </div>
    </div>

    <p class="status reveal"><span class="dot-live"></span>{{ t.available }}</p>

    <h1 class="hero-title" :aria-label="fullTitle" :key="fullTitle">
      <span class="mask-line" aria-hidden="true">
        <span class="block">
          <span class="inline-block">
            <template v-for="(w, i) in words" :key="i">
              <span class="word-nowrap"><span v-for="(ch, j) in w" :key="j" class="letter-hop">{{ ch }}</span></span>{{ i < words.length - 1 ? ' ' : '' }}
            </template>
          </span>
        </span>
      </span>
      <span class="mask-line" aria-hidden="true">
        <span class="block"><span class="text-flow">{{ t.headline[1] }}</span></span>
      </span>
    </h1>

    <div class="chips-row reveal">
      <span class="chip-pill">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>
        {{ t.roleChip }}
      </span>
      <span class="chip-pill">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>
        {{ t.location }}
      </span>
    </div>

    <div class="hero-ctas reveal">
      <a href="#work" class="btn-white big">
        {{ t.seeWork }}
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </a>
      <a :href="profile.cv[state.lang]" class="btn-dark big" download>
        {{ t.downloadCv }}
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M6 20h12"/></svg>
      </a>
    </div>
  </section>

  <section class="container stats-wrap reveal">
    <dl class="stats-card">
      <div v-for="s in t.stats()" :key="s.label" class="stat">
        <dt class="grad-num">{{ s.value }}</dt>
        <dd>{{ s.label }}</dd>
      </div>
    </dl>
  </section>
</template>
