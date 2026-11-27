<script setup>
import { about, experience, education, publications, skills } from '../data/site.js'
import { t, state } from '../store.js'
</script>

<template>
  <section id="about" class="container section about">
    <!-- Üst satır: metin + deneyim -->
    <div class="about-row top">
      <div class="about-intro reveal">
        <p class="eyebrow"><i class="dot-accent"></i>{{ t.about }}</p>
        <h2 class="h-section">{{ about.title[state.lang] }}</h2>
        <p class="lead">{{ about.lead[state.lang] }}</p>
        <p class="body-text">{{ about.body[state.lang] }}</p>
      </div>

      <div class="panel glow-blue reveal">
        <div class="panel-head">
          <span class="panel-icon">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M9 3h6a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v3H2V8a2 2 0 0 1 2-2h3V5a2 2 0 0 1 2-2Zm0 3h6V5H9v1ZM2 13h8v1.5a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1V13h8v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5Z"/></svg>
          </span>
          <span class="panel-label">{{ t.experience }}</span>
        </div>
        <ol class="rows">
          <li v-for="e in experience" :key="e.period.en" class="row exp">
            <span class="pill-date">{{ e.period[state.lang] }}</span>
            <div>
              <h3 class="row-title">{{ e.title[state.lang] }}</h3>
              <p class="row-sub">{{ e.org[state.lang] }}</p>
              <p class="row-desc">{{ e.desc[state.lang] }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>

    <!-- Alt satır: eğitim + yayınlar -->
    <div class="about-row bottom">
      <div class="panel glow-red reveal">
        <div class="panel-head">
          <span class="panel-icon">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 3 1 8.5 12 14l9-4.5V16h2V8.5L12 3Zm-6 9.7V16c0 1.7 2.7 3.5 6 3.5s6-1.8 6-3.5v-3.3l-6 3-6-3Z"/></svg>
          </span>
          <span class="panel-label">{{ t.education }}</span>
        </div>
        <ol class="rows">
          <li v-for="e in education" :key="e.period" class="row stacked">
            <div class="pill-line">
              <span class="pill-date">{{ e.period }}</span>
              <span v-if="e.note" class="pill-accent">{{ e.note[state.lang] }}</span>
            </div>
            <h3 class="row-title">{{ e.title[state.lang] }}</h3>
            <p class="row-sub">{{ e.org[state.lang] }}</p>
          </li>
        </ol>
      </div>

      <div class="panel glow-violet reveal">
        <div class="panel-head">
          <span class="panel-icon">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V17h3v4H8v-4h3v-2.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3Zm10 4v3a2 2 0 0 0 1-1.7V7h-1ZM6 7v1.3A2 2 0 0 0 7 10V7H6Z"/></svg>
          </span>
          <span class="panel-label">{{ t.publications }}</span>
        </div>
        <ol class="rows plain">
          <li v-for="p in publications" :key="p.title.en" class="row pub">
            <span class="pill-date">{{ p.year }}</span>
            <div>
              <h3 class="row-title medium">{{ p.title[state.lang] }}</h3>
              <p class="row-sub">{{ typeof p.venue === 'string' ? p.venue : p.venue[state.lang] }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>

    <!-- Yetenekler -->
    <div class="panel glow-blue skills-panel reveal">
      <div class="panel-head">
        <span class="panel-icon">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="m12 2 10 5-10 5L2 7l10-5Zm-7.9 8.6L12 14.5l7.9-3.9L22 11.7l-10 5-10-5 2.1-1.1Zm0 4.6L12 19.1l7.9-3.9 2.1 1.1-10 5-10-5 2.1-1.1Z"/></svg>
        </span>
        <span class="panel-label">{{ t.skills }}</span>
      </div>
      <div class="skill-cols">
        <div v-for="g in skills" :key="g.title.en">
          <h3 class="skill-title">{{ g.title[state.lang] }}</h3>
          <ul class="skill-chips">
            <li v-for="s in g.items[state.lang]" :key="s">{{ s }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
