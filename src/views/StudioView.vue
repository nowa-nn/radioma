<template>
  <div
    class="min-h-screen antialiased flex flex-col relative prism-font-active"
    :class="heroVariant === 2 || heroVariant === 3 ? 'bg-white' : 'bg-[#07101C]'"
  >
    <!-- Выбранный вариант хедера -->
    <StudioHeader
      :variant="headerVariant"
      :h3-top-color="h3TopColor"
      :overlay-hero="heroVariant === 4 || (headerVariant === 4 && heroVariant === 1)"
      :hero-dark="heroVariant === 1 || heroVariant === 4"
      :shop-enabled="shopEnabled"
    />

    <!-- Минималистичный переключатель вариантов для заказчика (бледные стрелочки) -->
    <div class="fixed right-2 sm:right-3 top-28 sm:top-[28%] z-20 flex flex-col items-end gap-1.5 select-none">
      <!-- Чекбоксы цвета верхнего яруса для десктопного H3 -->
      <div
        v-if="headerVariant === 3"
        class="hidden md:flex items-center gap-2 text-[10px] opacity-55 hover:opacity-100 transition-opacity duration-200 px-2 py-1 rounded bg-black/35 text-white/95"
      >
        <label class="inline-flex items-center gap-1 cursor-pointer">
          <input type="checkbox" :checked="h3TopColor === 'blue'" class="w-3 h-3 accent-[#0093CB]" @change="h3TopColor = 'blue'" />
          <span>Голубой</span>
        </label>
        <label class="inline-flex items-center gap-1 cursor-pointer">
          <input type="checkbox" :checked="h3TopColor === 'white'" class="w-3 h-3 accent-[#0093CB]" @change="h3TopColor = 'white'" />
          <span>Белый</span>
        </label>
      </div>
      <div
        class="flex items-center gap-1 text-[11px] opacity-40 hover:opacity-100 transition-opacity duration-200 px-1.5 py-0.5 rounded bg-black/30 text-white/90"
        :title="`Вариант хедера: H${headerVariant}`"
      >
        <span class="text-[10px] tracking-tight opacity-80 mr-0.5">H{{ headerVariant }}</span>
        <button
          type="button"
          class="px-1 hover:text-[#7FD3F5] cursor-pointer leading-none"
          aria-label="Предыдущий вариант хедера"
          @click="prevHeader"
        >
          ‹
        </button>
        <button
          type="button"
          class="px-1 hover:text-[#7FD3F5] cursor-pointer leading-none"
          aria-label="Следующий вариант хедера"
          @click="nextHeader"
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
          aria-label="Предыдущий вариант первого экрана"
          @click="prevHero"
        >
          ‹
        </button>
        <button
          type="button"
          class="px-1 hover:text-[#7FD3F5] cursor-pointer leading-none"
          aria-label="Следующий вариант первого экрана"
          @click="nextHero"
        >
          ›
        </button>
      </div>

      <!-- Выбор оттенка серого, палитра и опции отображения -->
      <div
        class="flex flex-col items-end gap-1 text-[10px] opacity-40 hover:opacity-100 transition-opacity duration-200 px-1.5 py-1 rounded bg-black/30 text-white/90"
        title="Настройки отображения блоков"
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
        <label class="inline-flex items-center gap-1 cursor-pointer pt-0.5">
          <input
            v-model="showNewYearSlide"
            type="checkbox"
            class="w-3 h-3 accent-[#0093CB]"
          />
          <span class="text-[10px] leading-none">НГ слайд</span>
        </label>
        <label class="inline-flex items-center gap-1 cursor-pointer pt-0.5">
          <input
            v-model="shopEnabled"
            type="checkbox"
            class="w-3 h-3 accent-[#0093CB]"
          />
          <span class="text-[10px] leading-none">Магазин</span>
        </label>
      </div>
    </div>

    <!-- Выбранный вариант Hero + блок Каталог -->
    <main class="flex-grow" :class="heroVariant >= 2 ? 'bg-white' : 'bg-[#07101C]'">
      <StudioHero
        :variant="heroVariant"
        :match-header-radius="headerVariant === 4 && heroVariant === 2"
        :header-variant="headerVariant"
        :show-new-year-slide="showNewYearSlide"
      />
      <StudioCatalog v-if="shopEnabled" :variant="1" :section-bg-color="activeBgHex" :is-dark="isGrayDark" />
      <StudioDirections />
      <StudioAbout
        :section-bg-color="alternateBg ? activeBgHex : '#FFFFFF'"
        :is-dark="alternateBg && isGrayDark"
      />
      <StudioNews />
      <StudioContacts :section-bg-color="activeBgHex" :is-dark="isGrayDark" />
    </main>

    <StudioFooter :shop-enabled="shopEnabled" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import StudioHeader from '../components/studio/StudioHeader.vue'
import StudioHero from '../components/studio/StudioHero.vue'
import StudioCatalog from '../components/studio/StudioCatalog.vue'
import StudioDirections from '../components/studio/StudioDirections.vue'
import StudioAbout from '../components/studio/StudioAbout.vue'
import StudioNews from '../components/studio/StudioNews.vue'
import StudioContacts from '../components/studio/StudioContacts.vue'
import StudioFooter from '../components/studio/StudioFooter.vue'
import HexColorPicker from '../components/studio/HexColorPicker.vue'

const headerVariant = ref(4) // 1..6 (по умолчанию H4)
const heroVariant = ref(1)   // 1..4 (на мобильных S3 скрыт)
const h3TopColor = ref('blue')
const grayTone = ref('light') // 'none' | 'light' | 'medium' | 'graphite' | 'custom'
const customHex = ref('#D2D2D4')
const isPaletteOpen = ref(false)
const alternateBg = ref(false)
const showNewYearSlide = ref(true)
const shopEnabled = ref(true)
const isDesktop = ref(typeof window !== 'undefined' ? window.innerWidth >= 768 : true)

const grayTones = [
  { id: 'none', short: 'Нет', label: 'Без выделения (белый фон)', hex: '#FFFFFF', dark: false },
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

const availableHeroVariants = computed(() => (isDesktop.value ? [1, 2, 3, 4] : [1, 2, 4]))

function handleResize() {
  if (typeof window === 'undefined') return
  isDesktop.value = window.innerWidth >= 768
  if (!isDesktop.value && heroVariant.value === 3) {
    heroVariant.value = 2
  }
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

function nextHeader() {
  headerVariant.value = (headerVariant.value % 6) + 1
}

function prevHeader() {
  headerVariant.value = ((headerVariant.value - 2 + 6) % 6) + 1
}

function nextHero() {
  const list = availableHeroVariants.value
  const idx = list.indexOf(heroVariant.value)
  heroVariant.value = list[(idx + 1) % list.length]
}

function prevHero() {
  const list = availableHeroVariants.value
  const idx = list.indexOf(heroVariant.value)
  heroVariant.value = list[(idx - 1 + list.length) % list.length]
}

function toggleCatalog() {
  catalogVariant.value = catalogVariant.value === 1 ? 2 : 1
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
