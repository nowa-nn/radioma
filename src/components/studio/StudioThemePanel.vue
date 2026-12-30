<template>
  <!-- Компактная панель редактора: только переключатель магазина + скрыть -->
  <Transition name="panel-slide">
    <div
      v-if="!isHidden"
      class="fixed bottom-4 right-4 z-50 flex items-center gap-3 px-3.5 py-2 rounded-full bg-white/92 backdrop-blur-md border border-slate-200/90 shadow-lg text-[#2B2E30]"
      role="region"
      aria-label="Редактор интерфейса"
    >
      <label
        class="flex items-center gap-2 text-xs font-medium text-[#2B2E30] cursor-pointer whitespace-nowrap select-none"
      >
        <input
          v-model="shopEnabled"
          type="checkbox"
          class="w-3.5 h-3.5 accent-[#0093CB] cursor-pointer"
        />
        <span>Интернет-магазин</span>
      </label>

      <label
        v-if="!shopEnabled"
        class="flex items-center gap-2 pl-3 border-l border-slate-200 text-xs font-medium text-[#2B2E30] cursor-pointer whitespace-nowrap select-none"
      >
        <input
          v-model="aboutFirst"
          type="checkbox"
          class="w-3.5 h-3.5 accent-[#0093CB] cursor-pointer"
        />
        <span>О компании первым</span>
      </label>

      <button
        type="button"
        class="pl-3 border-l border-slate-200 text-xs font-medium text-[#575A5D] hover:text-[#0093CB] transition-colors cursor-pointer whitespace-nowrap"
        @click="isHidden = true"
      >
        скрыть
      </button>
    </div>
  </Transition>

  <!-- Белая кнопка-стрелочка вверх для возврата панели -->
  <Transition name="arrow-pop">
    <button
      v-if="isHidden"
      type="button"
      class="fixed bottom-4 right-4 z-50 w-9 h-9 rounded-full bg-white border border-slate-200 shadow-md hover:shadow-lg hover:border-[#0093CB] text-[#2B2E30] hover:text-[#0093CB] flex items-center justify-center transition-colors cursor-pointer focus:outline-none"
      aria-label="Показать панель редактора"
      title="Показать панель редактора"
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

const { shopEnabled, aboutFirst } = useStudioTheme()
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
