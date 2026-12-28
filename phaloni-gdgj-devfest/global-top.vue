<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'
import { SECTIONS, sectionIndex, toneColor } from './lib/sections'

const nav = useNav()
const fm = computed<Record<string, any>>(() => nav.currentFrontmatter.value || {})
const tone = computed(() => fm.value.tone || 'open')
const accent = computed(() => toneColor(tone.value))
const activeIndex = computed(() => sectionIndex(tone.value))
const sectionFull = computed(() => fm.value.section || 'Phaloni')
const slideTitle = computed(() => fm.value.slideTitle || '')
const progress = computed(() => `${(nav.currentPage.value / Math.max(nav.total.value, 1)) * 100}%`)

const firstPages = computed<Record<string, number>>(() => {
  const map: Record<string, number> = {}
  for (const s of nav.slides.value) {
    const t = (s.meta as any)?.slide?.frontmatter?.tone
    if (t && map[t] == null)
      map[t] = (s as any).no ?? s.meta?.slide?.frontmatter?.page
  }
  return map
})

function goTo(toneId: string, fallbackIndex: number) {
  const page = firstPages.value[toneId]
  if (page)
    nav.go(page)
  else
    nav.go(fallbackIndex + 1)
}
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-brand">
      <div class="sidebar-logo dogri">फलोनी</div>
      <div class="sidebar-latin">PHALONI</div>
    </div>

    <nav class="sidebar-nav" aria-label="Sections">
      <div
        class="nav-thumb"
        :style="{
          transform: `translateY(${activeIndex * 44}px)`,
          background: `color-mix(in srgb, ${accent} 12%, transparent)`,
          borderColor: `color-mix(in srgb, ${accent} 30%, transparent)`,
        }"
      />
      <button
        v-for="(s, i) in SECTIONS"
        :key="s.tone"
        type="button"
        class="nav-item"
        :class="{ active: i === activeIndex }"
        :style="{ '--tone': toneColor(s.tone) }"
        @click="goTo(s.tone, i)"
      >
        <span class="nav-num">{{ s.no || '·' }}</span>
        <span class="nav-label">{{ s.label }}</span>
      </button>
    </nav>

    <div class="sidebar-foot">
      <span>GDG Jammu</span>
      <span>DevFest 2027</span>
    </div>
  </aside>

  <header class="chrome chrome-top">
    <div class="chrome-progress" :style="{ width: progress, background: accent }" />
    <div class="chrome-row">
      <div class="chrome-left">
        <span class="chrome-dot" :style="{ background: accent }" />
        <span class="chrome-section">{{ sectionFull }}</span>
      </div>
      <div class="chrome-right">
        <span class="chrome-title">{{ slideTitle }}</span>
      </div>
    </div>
  </header>
</template>

<style scoped>
.sidebar {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 176px;
  box-sizing: border-box;
  padding: 28px 12px 18px;
  background: rgba(255, 252, 246, 0.72);
  border-right: 1px solid rgba(42, 27, 18, 0.1);
  z-index: 300;
  font-family: Inter, system-ui, sans-serif;
  display: flex;
  flex-direction: column;
  pointer-events: auto;
}
.sidebar-brand {
  padding: 0 10px 22px;
}
.sidebar-logo {
  font-family: Kalam, 'Noto Sans Devanagari', sans-serif !important;
  font-weight: 700;
  font-size: 30px;
  line-height: 1;
  color: #b45127;
}
.sidebar-latin {
  margin-top: 5px;
  font-family: Manrope, sans-serif;
  font-weight: 700;
  font-size: 9.5px;
  letter-spacing: 0.32em;
  color: var(--ink-soft);
}
.sidebar-nav {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0;
}
.nav-thumb {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 44px;
  border-radius: 10px;
  border: 1px solid transparent;
  box-sizing: border-box;
  transition:
    transform 0.55s cubic-bezier(0.22, 0.8, 0.24, 1),
    background-color 0.45s ease,
    border-color 0.45s ease;
  pointer-events: none;
}
.nav-item {
  position: relative;
  z-index: 1;
  height: 44px;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0 8px;
  border: 0;
  background: transparent;
  border-radius: 10px;
  color: rgba(42, 27, 18, 0.42);
  font-family: Inter, sans-serif;
  font-size: 11.5px;
  line-height: 1.25;
  text-align: left;
  cursor: pointer;
  transition: color 0.35s ease, opacity 0.35s ease;
}
.nav-item:hover {
  color: rgba(42, 27, 18, 0.72);
}
.nav-item.active {
  color: var(--ink);
  font-weight: 600;
}
.nav-num {
  width: 14px;
  flex: 0 0 14px;
  text-align: center;
  font-family: Manrope, sans-serif;
  font-weight: 700;
  font-size: 10px;
  letter-spacing: 0;
  opacity: 0.55;
  transition: color 0.35s ease, opacity 0.35s ease;
}
.nav-item.active .nav-num {
  color: var(--tone);
  opacity: 1;
}
.nav-label {
  display: block;
}
.sidebar-foot {
  margin-top: auto;
  padding: 14px 10px 0;
  border-top: 1px solid rgba(42, 27, 18, 0.08);
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-size: 9.5px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(42, 27, 18, 0.44);
}

.chrome {
  position: absolute;
  left: 176px;
  right: 0;
  z-index: 200;
  pointer-events: none;
  font-family: Inter, system-ui, sans-serif;
  color: rgba(42, 27, 18, 0.56);
}
.chrome-top {
  top: 0;
  height: 46px;
}
.chrome-progress {
  position: absolute;
  top: 0;
  left: 0;
  height: 3px;
  opacity: 0.85;
  transition: width 0.5s cubic-bezier(0.22, 0.8, 0.24, 1), background-color 0.45s ease;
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
.chrome-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  display: inline-block;
}
.chrome-right {
  max-width: 48%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.chrome-title {
  opacity: 0.82;
}
</style>
