<template>
  <div class="min-h-screen antialiased flex flex-col relative bg-[#07101C] prism-font-active">
    <!-- Выбранный вариант хедера (H6 или H4) -->
    <V3Header
      :variant="headerVariant"
      :hero-dark="true"
    />

    <!-- Минималистичный переключатель вариантов для заказчика -->
    <div class="fixed right-2 sm:right-3 top-28 sm:top-[28%] z-20 flex flex-col items-end gap-1.5 select-none">
      <div
        class="flex items-center gap-1 text-[11px] opacity-40 hover:opacity-100 transition-opacity duration-200 px-1.5 py-0.5 rounded bg-black/30 text-white/90"
        :title="`Вариант хедера: H${headerVariant}`"
      >
        <span class="text-[10px] tracking-tight opacity-80 mr-0.5">H{{ headerVariant }}</span>
        <button
          type="button"
          class="px-1 hover:text-[#7FD3F5] cursor-pointer leading-none"
          aria-label="Переключить вариант хедера"
          @click="toggleHeader"
        >
          ‹
        </button>
        <button
          type="button"
          class="px-1 hover:text-[#7FD3F5] cursor-pointer leading-none"
          aria-label="Переключить вариант хедера"
          @click="toggleHeader"
        >
          ›
        </button>
      </div>

      <div
        class="flex items-center gap-1 text-[11px] opacity-40 hover:opacity-100 transition-opacity duration-200 px-1.5 py-0.5 rounded bg-black/30 text-white/90"
        :title="`Вариант первого экрана: S${heroVariant}`"
      >
        <span class="text-[10px] tracking-tight opacity-80 mr-0.5">S{{ heroVariant }}</span>
        <button
          type="button"
          class="px-1 hover:text-[#7FD3F5] cursor-pointer leading-none"
          aria-label="Переключить вариант первого экрана"
          @click="toggleHero"
        >
          ‹
        </button>
        <button
          type="button"
          class="px-1 hover:text-[#7FD3F5] cursor-pointer leading-none"
          aria-label="Переключить вариант первого экрана"
          @click="toggleHero"
        >
          ›
        </button>
      </div>

      <!-- Выбор оттенка серого, палитра и схема чередования блоков -->
      <div
        class="flex flex-col items-end gap-1 text-[10px] opacity-40 hover:opacity-100 transition-opacity duration-200 px-1.5 py-1 rounded bg-black/30 text-white/90"
        title="Цвет фона выделенных блоков"
      >
        <div class="flex items-center gap-1">
          <button
            v-for="tone in grayTones"
            :key="tone.id"
            type="button"
            class="px-1.5 py-0.5 rounded text-[10px] leading-none cursor-pointer transition-colors"
            :class="grayTone === tone.id ? 'bg-[#0093CB] text-white' : 'hover:text-[#7FD3F5] text-white/80'"
            :title="tone.label"
            @click="grayTone = tone.id"
          >
            {{ tone.short }}
          </button>
          <button
            type="button"
            class="px-1.5 py-0.5 rounded text-[10px] leading-none cursor-pointer transition-colors"
            :class="grayTone === 'custom' ? 'bg-[#0093CB] text-white' : 'hover:text-[#7FD3F5] text-white/80'"
            title="Выбрать свой цвет в палитре"
            @click="grayTone = 'custom'; isPaletteOpen = !isPaletteOpen"
          >
            Палитра
          </button>
        </div>
        <div v-if="isPaletteOpen" class="mt-1">
          <HexColorPicker v-model="customHex" @update:model-value="grayTone = 'custom'" @close="isPaletteOpen = false" />
        </div>
        <label class="inline-flex items-center gap-1 cursor-pointer pt-0.5">
          <input
            v-model="alternateBg"
            type="checkbox"
            class="w-3 h-3 accent-[#0093CB]"
          />
          <span class="text-[10px] leading-none">Чередовать</span>
        </label>
      </div>
    </div>

    <!-- Основное содержимое -->
    <main class="flex-grow bg-[#07101C]">
      <V3Hero :variant="heroVariant" />
      <StudioCatalog :section-bg-color="activeBgHex" :is-dark="isGrayDark" />
      <StudioDirections />
      <StudioAbout
        :section-bg-color="alternateBg ? activeBgHex : '#FFFFFF'"
        :is-dark="alternateBg && isGrayDark"
      />
      <StudioNews />
      <StudioContacts :section-bg-color="activeBgHex" :is-dark="isGrayDark" />
    </main>

    <StudioFooter />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import V3Header from '../components/v3/V3Header.vue'
import V3Hero from '../components/v3/V3Hero.vue'
import StudioCatalog from '../components/studio/StudioCatalog.vue'
import StudioDirections from '../components/studio/StudioDirections.vue'
import StudioAbout from '../components/studio/StudioAbout.vue'
import StudioNews from '../components/studio/StudioNews.vue'
import StudioContacts from '../components/studio/StudioContacts.vue'
import StudioFooter from '../components/studio/StudioFooter.vue'
import HexColorPicker from '../components/studio/HexColorPicker.vue'

const headerVariant = ref(6) // 6 (по умолчанию) или 4
const heroVariant = ref(4)   // 4 (по умолчанию) или 1
const grayTone = ref('light') // 'light' | 'medium' | 'graphite' | 'custom'
const customHex = ref('#D2D2D4')
const isPaletteOpen = ref(false)
const alternateBg = ref(false)

const grayTones = [
  { id: 'light', short: '1', label: 'Светло-серый', hex: '#F1F3F5', dark: false },
  { id: 'medium', short: '2', label: 'Средний нейтральный серый', hex: '#D2D2D4', dark: false },
  { id: 'graphite', short: '3', label: 'Графитовый', hex: '#4F545B', dark: true }
]

const activeBgHex = computed(() => {
  if (grayTone.value === 'custom') return customHex.value
  return (grayTones.find((t) => t.id === grayTone.value) || grayTones[0]).hex
})

const isGrayDark = computed(() => {
  if (grayTone.value === 'custom') {
    const hex = customHex.value.replace('#', '')
    const r = parseInt(hex.substring(0, 2), 16) || 0
    const g = parseInt(hex.substring(2, 4), 16) || 0
    const b = parseInt(hex.substring(4, 6), 16) || 0
    return (0.299 * r + 0.587 * g + 0.114 * b) < 140
  }
  return (grayTones.find((t) => t.id === grayTone.value) || grayTones[0]).dark
})

function toggleHeader() {
  headerVariant.value = headerVariant.value === 6 ? 4 : 6
}

function toggleHero() {
  heroVariant.value = heroVariant.value === 4 ? 1 : 4
}
</script>

<style scoped>
.prism-font-active,
.prism-font-active * {
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif !important;
  text-rendering: geometricprecision;
  -webkit-font-smoothing: antialiased;
}
</style>
