<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import ProjectThumb from './ProjectThumb.vue'

// Proje görselleri için kaydırmalı slider: otomatik geçiş, nokta göstergesi,
// sürükleme / kaydırma, klavye okları. Tek görselde gösterge gizlenir.
const props = defineProps({ slug: String, title: String, count: { type: Number, default: 1 }, interval: { type: Number, default: 4500 } })
const total = computed(() => Math.max(1, props.count))
const index = ref(0)
const paused = ref(false)
let timer

const go = (i) => { index.value = (i + total.value) % total.value }
const next = () => go(index.value + 1)
const prev = () => go(index.value - 1)

function start() {
  stop()
  if (total.value > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    timer = setInterval(() => { if (!paused.value && !document.hidden) next() }, props.interval)
  }
}
function stop() { clearInterval(timer) }
onMounted(start)
onUnmounted(stop)
watch(() => props.slug, () => { index.value = 0; start() })

// Dokunmatik / fare ile sürükleme
const dragX = ref(0)
let startX = null
function down(e) { if (total.value < 2) return; startX = e.clientX; paused.value = true }
function move(e) { if (startX !== null) dragX.value = e.clientX - startX }
function up() {
  if (startX === null) return
  if (dragX.value < -50) next(); else if (dragX.value > 50) prev()
  startX = null; dragX.value = 0; paused.value = false; start()
}
function pick(i) { go(i); start() }
</script>

<template>
  <div
    class="slider" :class="{ dragging: dragX !== 0 }" role="region" aria-roledescription="carousel" :aria-label="title"
    tabindex="0" @mouseenter="paused = true" @mouseleave="paused = false; up()"
    @keydown.left.prevent="prev(); start()" @keydown.right.prevent="next(); start()"
    @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up"
  >
    <div class="slider-track" :style="{ transform: `translateX(calc(${-index * 100}% + ${dragX}px))` }">
      <div v-for="n in total" :key="n" class="slide" :aria-hidden="n - 1 !== index" role="group" :aria-label="`${n} / ${total}`">
        <ProjectThumb :slug="slug" :title="title" :n="n" eager />
      </div>
    </div>

    <div v-if="total > 1" class="slider-dots" role="tablist">
      <button
        v-for="n in total" :key="n" role="tab" :aria-selected="n - 1 === index" :aria-label="`${n}. görsel`"
        class="slider-dot" :class="{ active: n - 1 === index }" @click.stop="pick(n - 1)" @pointerdown.stop
      ></button>
    </div>
  </div>
</template>
