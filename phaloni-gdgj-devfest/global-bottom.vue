<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useNav } from '@slidev/client'
import { toneColor } from './lib/sections'
import { elapsed } from './lib/format'
import { ensureTimer, now, startedAt } from './lib/timer'

const nav = useNav()
const fm = computed<Record<string, any>>(() => nav.currentFrontmatter.value || {})
const accent = computed(() => toneColor(fm.value.tone))

const total = computed(() => nav.total.value)
const page = computed(() => nav.currentPage.value)
const time = computed(() => elapsed(startedAt.value, now.value))

onMounted(() => {
  ensureTimer()
})
onUnmounted(() => {})
</script>

<template>
  <footer class="chrome chrome-bottom">
    <div class="chrome-row">
      <div class="chrome-left">
        <span class="chrome-name">Avinash Thakur</span>
        <span class="chrome-sep">·</span>
        <span>GDG Jammu · DevFest 2027</span>
      </div>
      <div class="chrome-right">
        <span class="chrome-count"><b :style="{ color: accent }">{{ page }}</b> / {{ total }}</span>
        <span class="chrome-divider" />
        <span class="chrome-timer" title="Elapsed time">◷ {{ time }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.chrome {
  position: absolute;
  left: 176px;
  right: 0;
  z-index: 200;
  pointer-events: none;
  font-family: Inter, system-ui, sans-serif;
  color: rgba(42, 27, 18, 0.56);
  border-top: 1px solid rgba(42, 27, 18, 0.08);
  background: rgba(255, 252, 246, 0.5);
}
.chrome-bottom {
  bottom: 0;
  height: 36px;
  box-sizing: border-box;
}
.chrome-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 32px 0 28px;
  box-sizing: border-box;
  font-size: 10px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}
.chrome-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  white-space: nowrap;
}
.chrome-right {
  display: flex;
  align-items: center;
  gap: 14px;
}
.chrome-sep {
  opacity: 0.35;
}
.chrome-name {
  font-weight: 600;
  letter-spacing: 0.12em;
}
.chrome-count {
  letter-spacing: 0.12em;
}
.chrome-count b {
  font-weight: 700;
}
.chrome-divider {
  width: 1px;
  height: 12px;
  background: currentColor;
  opacity: 0.25;
}
.chrome-timer {
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.12em;
  min-width: 62px;
  text-align: right;
}
</style>
