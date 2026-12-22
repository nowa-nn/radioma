<template>
  <!-- Выдвижная панель настроек дизайна -->
  <Transition name="panel-slide">
    <div
      v-if="!isHidden"
      class="fixed bottom-4 right-4 z-50 max-w-[calc(100vw-2rem)] flex flex-wrap items-center gap-x-2.5 gap-y-2 px-3 py-2 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-lg text-[#2B2E30]"
      role="region"
      aria-label="Настройки внешнего вида"
    >
      <!-- Оттенок серого -->
      <div class="flex items-center gap-1.5">
        <span class="text-[11px] font-medium text-[#575A5D] whitespace-nowrap">
          Фон:
        </span>
        <div class="flex items-center gap-1">
          <button
            v-for="opt in sectionBgOptions"
            :key="opt.hex"
            type="button"
            class="w-4 h-4 rounded-full border transition-transform cursor-pointer focus:outline-none"
            :class="activeSectionBg === opt.hex
              ? 'border-[#0093CB] ring-2 ring-[#0093CB]/35 scale-110'
              : 'border-slate-300 hover:scale-105'"
            :style="{ backgroundColor: opt.hex }"
            :title="`${opt.label} (${opt.hex})`"
            :aria-label="`${opt.label} (${opt.hex})`"
            :aria-pressed="activeSectionBg === opt.hex"
            @click="activeSectionBg = opt.hex"
          ></button>
        </div>
        <span class="text-[10px] font-mono text-[#575A5D] hidden md:inline">{{ activeSectionBg }}</span>
      </div>

      <!-- Шрифтовая пара -->
      <label class="flex items-center gap-1.5 pl-2.5 border-l border-slate-200 text-[11px] font-medium text-[#575A5D] whitespace-nowrap">
        <span>Шрифт:</span>
        <select
          v-model="activeFontPair"
          aria-label="Выбор шрифтовой пары"
          class="h-6 pl-2 pr-6 text-[11px] font-semibold text-[#2B2E30] bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-[#0093CB] rounded-md outline-none cursor-pointer transition-colors"
        >
          <option v-for="fp in fontPairOptions" :key="fp.id" :value="fp.id">
            {{ fp.label }}
          </option>
        </select>
      </label>

      <!-- Чекбокс НГ слайда -->
      <label
        class="flex items-center gap-1.5 pl-2.5 border-l border-slate-200 text-[11px] font-medium text-[#575A5D] hover:text-[#2B2E30] cursor-pointer whitespace-nowrap select-none"
        title="Отключить затемнение фото на новогоднем слайде и включить тень под текстом"
      >
        <input
          v-model="nyNoOverlay"
          type="checkbox"
          class="w-3.5 h-3.5 accent-[#0093CB] cursor-pointer"
        />
        <span>НГ без затемнения</span>
      </label>

      <!-- Кнопка скрыть -->
      <button
        type="button"
        class="pl-2.5 border-l border-slate-200 text-[11px] font-medium text-[#575A5D] hover:text-[#0093CB] transition-colors cursor-pointer whitespace-nowrap"
        @click="isHidden = true"
      >
        скрыть
      </button>
    </div>
  </Transition>

  <!-- Маленькая белая кнопка-стрелочка вверх для возврата панели -->
  <Transition name="arrow-pop">
    <button
      v-if="isHidden"
      type="button"
      class="fixed bottom-4 right-4 z-50 w-9 h-9 rounded-full bg-white border border-slate-200 shadow-md hover:shadow-lg hover:border-[#0093CB] text-[#2B2E30] hover:text-[#0093CB] flex items-center justify-center transition-colors cursor-pointer focus:outline-none"
      aria-label="Показать панель настроек"
      title="Показать панель настроек"
      @click="isHidden = false"
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  </Transition>
</template>

<script setup>
import { ref } from 'vue'
import { useStudioTheme } from '../../composables/useStudioTheme.js'

const {
  sectionBgOptions,
  fontPairOptions,
  activeSectionBg,
  nyNoOverlay,
  activeFontPair
} = useStudioTheme()

const isHidden = ref(false)
</script>

<style scoped>
.panel-slide-enter-active,
.panel-slide-leave-active {
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
}

.panel-slide-enter-from,
.panel-slide-leave-to {
  transform: translateY(140%);
  opacity: 0;
}

.arrow-pop-enter-active,
.arrow-pop-leave-active {
  transition: transform 0.25s ease, opacity 0.2s ease;
}

.arrow-pop-enter-from,
.arrow-pop-leave-to {
  transform: translateY(12px) scale(0.85);
  opacity: 0;
}
</style>
