<script setup>
import { ref, computed, watch } from 'vue'
import { details } from '../data/details.js'

// n: kaçıncı görsel → public/projects/<slug>-<n>.(webp|gif|jpg|png)
// Dosya bulunamazsa sıradaki uzantı denenir, hiçbiri yoksa renkli yer tutucu gösterilir.
const props = defineProps({ slug: String, title: String, n: { type: Number, default: 1 }, eager: Boolean })
const base = import.meta.env.BASE_URL
const exts = ['webp', 'gif', 'jpg', 'png']
const exists = computed(() => (details[props.slug]?.img ?? 1) >= props.n)
const extIndex = ref(0)
watch(() => [props.slug, props.n], () => (extIndex.value = 0))
const src = computed(() => `${base}projects/${props.slug}-${props.n}.${exts[extIndex.value]}`)
const failed = computed(() => extIndex.value >= exts.length)

const hue = computed(() => [...props.slug].reduce((a, c) => a + c.charCodeAt(0), 0) % 360)
const initials = computed(() => props.title.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toLocaleUpperCase('tr'))
</script>

<template>
  <div class="thumb">
    <img v-if="exists && !failed" :src="src" :alt="title" :loading="eager ? 'eager' : 'lazy'" draggable="false" @error="extIndex++" />
    <div v-else class="thumb-fallback" :style="{ '--h': hue }">{{ initials }}</div>
  </div>
</template>
