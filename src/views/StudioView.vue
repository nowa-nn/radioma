<template>
  <div class="min-h-screen antialiased flex flex-col relative bg-[#07101C] prism-font-active">
    <!-- Хедер H4 (магазин включен) -->
    <StudioHeader
      :variant="4"
      :overlay-hero="true"
      :hero-dark="true"
      :shop-enabled="true"
    />

    <!-- Основное содержимое: порядок блоков зафиксирован без панели конфигуратора -->
    <main class="flex-grow bg-[#07101C]">
      <StudioHero
        :variant="1"
        :header-variant="4"
        :show-new-year-slide="true"
        :ny-no-overlay="nyNoOverlay"
      />
      <StudioCatalog :variant="1" :section-bg-color="activeSectionBg" :is-dark="false" />
      <StudioDirections />
      <StudioAbout section-bg-color="#FFFFFF" :is-dark="false" />
      <StudioNews />
      <StudioContacts :section-bg-color="activeSectionBg" :is-dark="false" />
    </main>

    <StudioFooter :shop-enabled="true" />

    <!-- Компактный переключатель оттенка серого для блоков «Каталог» и «Контакты» -->
    <div
      class="fixed bottom-4 right-4 z-40 flex items-center gap-2 px-2.5 py-2 rounded-full bg-white/85 backdrop-blur-md border border-slate-200/90 shadow-lg text-[#2B2E30]"
      role="region"
      aria-label="Выбор оттенка серого для блоков Каталог и Контакты"
    >
      <button
        type="button"
        class="text-[11px] font-medium text-[#575A5D] hover:text-[#2B2E30] transition-colors cursor-pointer px-1 whitespace-nowrap"
        @click="bgPickerExpanded = !bgPickerExpanded"
      >
        Фон: <span class="font-semibold text-[#2B2E30]">{{ currentBgOption.label }}</span>
      </button>

      <div v-if="bgPickerExpanded" class="flex items-center gap-1.5 pl-1 border-l border-slate-200">
        <button
          v-for="opt in sectionBgOptions"
          :key="opt.hex"
          type="button"
          class="w-5 h-5 rounded-full border transition-transform cursor-pointer focus:outline-none"
          :class="activeSectionBg === opt.hex
            ? 'border-[#0093CB] ring-2 ring-[#0093CB]/35 scale-110'
            : 'border-slate-300 hover:scale-105'"
          :style="{ backgroundColor: opt.hex }"
          :title="`${opt.label} (${opt.hex})`"
          :aria-label="`${opt.label} (${opt.hex})`"
          :aria-pressed="activeSectionBg === opt.hex"
          @click="activeSectionBg = opt.hex"
        ></button>
        <span class="text-[10px] font-mono text-[#575A5D] pl-1 pr-0.5 hidden sm:inline">{{ activeSectionBg }}</span>
      </div>

      <label
        class="flex items-center gap-1.5 pl-2 border-l border-slate-200 text-[11px] font-medium text-[#575A5D] hover:text-[#2B2E30] cursor-pointer whitespace-nowrap select-none"
        title="Отключить затемнение фото на новогоднем слайде и включить тень под текстом"
      >
        <input
          v-model="nyNoOverlay"
          type="checkbox"
          class="w-3.5 h-3.5 accent-[#0093CB] cursor-pointer"
        />
        <span>НГ без затемнения</span>
      </label>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import StudioHeader from '../components/studio/StudioHeader.vue'
import StudioHero from '../components/studio/StudioHero.vue'
import StudioCatalog from '../components/studio/StudioCatalog.vue'
import StudioDirections from '../components/studio/StudioDirections.vue'
import StudioAbout from '../components/studio/StudioAbout.vue'
import StudioNews from '../components/studio/StudioNews.vue'
import StudioContacts from '../components/studio/StudioContacts.vue'
import StudioFooter from '../components/studio/StudioFooter.vue'

const sectionBgOptions = [
  { hex: '#D2D2D4', label: 'Текущий' },
  { hex: '#BFBFBF', label: 'Плотный' },
  { hex: '#CCCCCC', label: 'Средний' },
  { hex: '#D9D9D9', label: 'Нейтральный' },
  { hex: '#E0E0E0', label: 'Мягкий' },
  { hex: '#E6E6E6', label: 'Светлый' },
  { hex: '#ECECEC', label: 'Пепельный' },
  { hex: '#F2F2F2', label: 'Воздушный' },
  { hex: '#F7F7F7', label: 'Ультрасветлый' },
  { hex: '#FFFFFF', label: 'Белый' }
]

const activeSectionBg = ref('#D2D2D4')
const bgPickerExpanded = ref(true)
const nyNoOverlay = ref(false)
const currentBgOption = computed(() =>
  sectionBgOptions.find((o) => o.hex === activeSectionBg.value) || sectionBgOptions[0]
)
</script>

<style scoped>
.prism-font-active,
.prism-font-active * {
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  text-rendering: geometricprecision;
  -webkit-font-smoothing: antialiased;
}

.prism-font-active :deep(.futura-heading),
.prism-font-active :deep(.futura-heading *) {
  font-family: 'Futura LT', 'Futura PT', 'Jost', 'Futura', 'Helvetica Neue', Arial, sans-serif !important;
  font-weight: 700;
}

.prism-font-active :deep(.futura-subtitle),
.prism-font-active :deep(.futura-subtitle *) {
  font-family: 'Futura LT', 'Futura PT', 'Jost', 'Futura', 'Helvetica Neue', Arial, sans-serif !important;
  font-weight: 400;
}
</style>
