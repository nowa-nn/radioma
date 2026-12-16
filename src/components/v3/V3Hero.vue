<template>
  <!-- ======================================================================= -->
  <!-- ВАРИАНТ S4: В стиле Prism (полноэкранный, зум фото + анимация текста)   -->
  <!-- ======================================================================= -->
  <section
    v-if="variant === 4"
    class="w-full relative overflow-hidden bg-[#08090D] text-white touch-pan-y flex flex-col justify-end min-h-[560px] h-[100svh]"
    @touchstart.passive="handleTouchStart"
    @touchmove.passive="handleTouchMove"
    @touchend="handleTouchEnd"
  >
    <!-- Фоновые фото с анимацией масштаба и проявления как на prism.top -->
    <Transition name="prism-slide">
      <div :key="currentSlideItem.id" class="absolute inset-0 w-full h-full pointer-events-none">
        <img
          :src="currentSlideItem.image"
          :alt="currentSlideItem.title"
          class="w-full h-full object-cover object-center prism-hero-media"
        />
        <!-- Двойной градиент как на prism.top -->
        <div
          class="absolute inset-0 pointer-events-none"
          style="background: linear-gradient(90deg, rgba(8,9,13,0.88) 0%, rgba(8,9,13,0.42) 43%, rgba(8,9,13,0.08) 70%), linear-gradient(rgba(5,6,9,0.25) 0%, rgba(5,6,9,0.08) 32%, rgba(5,6,9,0.48) 58%, rgba(5,6,9,0.88) calc(100% - 150px), #08090D 100%);"
        ></div>
      </div>
    </Transition>

    <div class="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-6 sm:pb-9 pt-24">
      <!-- Текст с анимацией появления снизу вверх; кнопка «Подробнее» справа от текста -->
      <Transition name="prism-copy" mode="out-in">
        <div :key="currentSlideItem.id">
          <h1 class="text-2xl sm:text-4xl/[1.18] lg:text-[44px]/[1.18] font-bold text-white tracking-[-0.02em] max-w-4xl line-clamp-2 pb-1">
            {{ currentSlideItem.title }}
          </h1>

          <div class="mt-3 sm:mt-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-5 lg:gap-10">
            <p class="text-white/80 text-xs sm:text-sm lg:text-base leading-relaxed max-w-2xl">
              {{ currentSlideItem.description }}
            </p>

            <div class="flex flex-wrap items-center gap-3 flex-shrink-0">
              <span class="group inline-flex items-center gap-3.5 border-b border-white pb-1 text-xs sm:text-sm lg:text-base font-semibold text-white cursor-default select-none whitespace-nowrap">
                <span>{{ currentSlideItem.buttonText || 'Подробнее' }}</span>
                <svg class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6-6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Индикаторы слайдов (полосы прогресс-бара + кнопка паузы справа как в S1) -->
      <div class="mt-6 sm:mt-8 w-full flex items-center gap-3 sm:gap-4">
        <div class="flex-1 grid grid-cols-5 gap-2 sm:gap-3" role="tablist" aria-label="Слайды">
          <button
            v-for="(slide, idx) in slides"
            :key="slide.id"
            type="button"
            role="tab"
            :aria-selected="currentSlide === idx"
            :aria-label="`Слайд ${idx + 1}: ${slide.title}`"
            class="py-2 -my-2 cursor-pointer focus:outline-none group"
            @click="setSlide(idx)"
          >
            <div class="w-full h-[3px] rounded-full bg-white/25 group-hover:bg-white/40 transition-colors overflow-hidden">
              <div v-if="idx < currentSlide" class="h-full w-full rounded-full bg-white/75"></div>
              <div
                v-else-if="idx === currentSlide"
                :key="`${currentSlide}-${animEpoch}`"
                class="h-full rounded-full bg-white/80 hero-progress-fill"
                :style="{ animationPlayState: isPaused ? 'paused' : 'running' }"
                @animationend="nextSlide"
              ></div>
            </div>
          </button>
        </div>

        <button
          type="button"
          class="flex-shrink-0 p-1 text-white/45 hover:text-white/85 transition-colors cursor-pointer focus:outline-none"
          :aria-label="isUserPaused ? 'Возобновить' : 'Пауза'"
          :title="isUserPaused ? 'Возобновить' : 'Пауза'"
          @click="togglePlayPause"
        >
          <svg v-if="isUserPaused" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
          <svg v-else class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 5h3.5v14H6zm8.5 0H18v14h-3.5z" />
          </svg>
        </button>
      </div>
    </div>
  </section>

  <!-- ======================================================================= -->
  <!-- ВАРИАНТ S1: Полноформатный на всю ширину экрана (без рамок)            -->
  <!-- ======================================================================= -->
  <section
    v-else
    class="w-full relative overflow-hidden bg-[#07101C] text-white touch-pan-y flex flex-col justify-end min-h-[540px] h-[100svh]"
    @touchstart.passive="handleTouchStart"
    @touchmove.passive="handleTouchMove"
    @touchend="handleTouchEnd"
  >
    <div
      v-for="(slide, idx) in slides"
      :key="slide.id"
      class="absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out pointer-events-none"
      :class="currentSlide === idx ? 'opacity-100 z-0' : 'opacity-0 -z-10'"
    >
      <img
        :src="slide.image"
        :alt="slide.title"
        class="w-full h-full object-cover object-center"
        :loading="idx === 0 ? 'eager' : 'lazy'"
      />
      <div
        class="absolute inset-0 pointer-events-none"
        style="background: linear-gradient(180deg, rgba(7,16,28,0.04) 0%, rgba(7,16,28,0.34) 36%, rgba(7,16,28,0.85) 70%, #07101C 100%);"
      ></div>
    </div>

    <div class="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-5 sm:pb-8 pt-10">
      <h1 class="text-xl/[1.24] sm:text-2xl/[1.24] lg:text-[34px]/[1.24] font-bold text-white tracking-tight max-w-4xl line-clamp-2 pb-1">
        {{ currentSlideItem.title }}
      </h1>

      <div class="mt-2.5 sm:mt-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-5 lg:gap-10">
        <p class="text-slate-200 text-xs sm:text-sm lg:text-base leading-relaxed max-w-2xl">
          {{ currentSlideItem.description }}
        </p>

        <div class="flex flex-wrap items-center gap-3 flex-shrink-0">
          <span
            class="inline-block bg-[#0093CB] text-white font-semibold rounded-sm text-xs sm:text-sm px-5 py-2.5 whitespace-nowrap cursor-default select-none"
          >
            {{ currentSlideItem.buttonText || 'Подробнее' }}
          </span>
          <a
            href="#directions"
            class="inline-block border border-white/35 hover:border-white text-white font-medium rounded-sm transition-colors text-xs sm:text-sm px-4 py-2.5 whitespace-nowrap"
          >
            Все направления
          </a>
        </div>
      </div>

      <!-- Полосы с плавным CSS-прогресс-баром + кнопка паузы справа -->
      <div class="mt-6 sm:mt-7 w-full flex items-center gap-3 sm:gap-4">
        <div class="flex-1 grid grid-cols-5 gap-2 sm:gap-3" role="tablist" aria-label="Слайды">
          <button
            v-for="(slide, idx) in slides"
            :key="slide.id"
            type="button"
            role="tab"
            :aria-selected="currentSlide === idx"
            :aria-label="`Слайд ${idx + 1}: ${slide.title}`"
            class="py-2 -my-2 cursor-pointer focus:outline-none group"
            @click="setSlide(idx)"
          >
            <div class="w-full h-[3px] rounded-full bg-white/25 group-hover:bg-white/40 transition-colors overflow-hidden">
              <div v-if="idx < currentSlide" class="h-full w-full rounded-full bg-white/75"></div>
              <div
                v-else-if="idx === currentSlide"
                :key="`${currentSlide}-${animEpoch}`"
                class="h-full rounded-full bg-white/80 hero-progress-fill"
                :style="{ animationPlayState: isPaused ? 'paused' : 'running' }"
                @animationend="nextSlide"
              ></div>
            </div>
          </button>
        </div>

        <button
          type="button"
          class="flex-shrink-0 p-1 text-white/45 hover:text-white/85 transition-colors cursor-pointer focus:outline-none"
          :aria-label="isUserPaused ? 'Возобновить' : 'Пауза'"
          :title="isUserPaused ? 'Возобновить' : 'Пауза'"
          @click="togglePlayPause"
        >
          <svg v-if="isUserPaused" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
          <svg v-else class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 5h3.5v14H6zm8.5 0H18v14h-3.5z" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

defineProps({
  variant: {
    type: Number,
    default: 4 // 4 = Prism, 1 = Полноформатный S1
  }
})

const baseUrl = import.meta.env.BASE_URL
const currentSlide = ref(0)
const animEpoch = ref(0)
const isUserPaused = ref(false)
const isHovered = ref(false)

const isPaused = computed(() => isUserPaused.value || isHovered.value)

const slides = [
  {
    id: 'company-overview',
    title: 'РАДИОМА — радиосвязь и навигация с 1995 года',
    description: 'Отечественный производитель и системный интегратор ведомственных комплексов и систем связи.',
    buttonText: 'О компании',
    image: `${baseUrl}images/pome/dscf2.jpg`
  },
  {
    id: 'suds-ais',
    title: 'Оборудование систем управления движением судов (СУДС — АИС)',
    description: 'Береговое и судовое оборудование АИС, лоцманские комплексы и системы.',
    buttonText: 'Подробнее',
    image: `${baseUrl}images/pome/dscf18.jpg`
  },
  {
    id: 'gmssb',
    title: 'Системы глобальной морской связи при бедствии (ГМССБ)',
    description: 'Береговые и судовые комплексы, радиооборудование ГМССБ и аварийные средства связи.',
    buttonText: 'Подробнее',
    image: `${baseUrl}images/pome/dscf05.jpg`
  },
  {
    id: 'marine-radio',
    title: 'Радиостанции для оснащения морских и речных судов',
    description: 'Стационарные и носимые радиостанции морского диапазона с сертификатами РМРС и РКО.',
    buttonText: 'Подробнее',
    image: `${baseUrl}images/pome/dscf13.jpg`
  },
  {
    id: 'antennas',
    title: 'Антенны и антенно-фидерные устройства',
    description: 'Морские, базовые и стационарные антенны, кабели и элементы крепления.',
    buttonText: 'Подробнее',
    image: `${baseUrl}images/pome/dscf8.jpg`
  }
]

const currentSlideItem = computed(() => slides[currentSlide.value] || slides[0])

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % slides.length
  animEpoch.value++
}

function prevSlide() {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length
  animEpoch.value++
}

function setSlide(idx) {
  currentSlide.value = idx
  animEpoch.value++
}

function togglePlayPause() {
  isUserPaused.value = !isUserPaused.value
}

let touchStartX = 0
let touchStartY = 0
let touchEndX = 0
let touchEndY = 0

function handleTouchStart(e) {
  touchStartX = e.touches[0].clientX
  touchStartY = e.touches[0].clientY
  touchEndX = touchStartX
  touchEndY = touchStartY
}

function handleTouchMove(e) {
  touchEndX = e.touches[0].clientX
  touchEndY = e.touches[0].clientY
}

function handleTouchEnd() {
  const dx = touchEndX - touchStartX
  const dy = touchEndY - touchStartY
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    if (dx < 0) nextSlide()
    else prevSlide()
  }
  isHovered.value = false
}

onMounted(() => {
  slides.forEach(s => {
    const img = new Image()
    img.src = s.image
  })
})
</script>

<style scoped>
@keyframes heroProgressFill {
  from {
    width: 0%;
  }
  to {
    width: 100%;
  }
}

.hero-progress-fill {
  animation: heroProgressFill 7s linear forwards;
}

@keyframes prismHeroIn {
  0% {
    opacity: 0;
    transform: scale(1.025);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.prism-hero-media {
  animation: prismHeroIn 1.4s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

.prism-slide-enter-active,
.prism-slide-leave-active {
  transition: opacity 0.65s, transform 0.85s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.prism-slide-enter-from {
  opacity: 0;
  transform: scale(1.025);
}
.prism-slide-leave-to {
  opacity: 0;
  transform: scale(1.01);
}

.prism-copy-enter-active,
.prism-copy-leave-active {
  transition: opacity 0.35s, transform 0.4s;
}
.prism-copy-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.prism-copy-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
