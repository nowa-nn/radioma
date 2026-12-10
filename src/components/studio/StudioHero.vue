<template>
  <!-- ======================================================================= -->
  <!-- ВАРИАНТ S1: Полноформатный на всю ширину экрана (без рамок)            -->
  <!-- ======================================================================= -->
  <section
    v-if="variant === 1"
    class="w-full relative overflow-hidden bg-[#07101C] text-white touch-pan-y flex flex-col justify-end min-h-[540px]"
    :class="s1HeightClass"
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
      <h1 class="text-xl sm:text-2xl lg:text-[32px] xl:text-[36px] font-bold text-white tracking-tight leading-[1.28] max-w-3xl pb-0.5">
        {{ currentSlideItem.title }}
      </h1>

      <div class="mt-2.5 sm:mt-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-5 lg:gap-10">
        <p class="text-slate-200 text-xs sm:text-sm lg:text-base leading-relaxed max-w-2xl">
          {{ currentSlideItem.description }}
        </p>

        <div class="flex flex-wrap items-center gap-3 flex-shrink-0">
          <span
            v-if="currentSlideItem.routeLink"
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

      <!-- Полосы с плавным CSS-прогресс-баром (пролистанные заполнены на 100%) + кнопка паузы справа без подложки -->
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
              <!-- Пролистанные слайды: полностью заполнены -->
              <div v-if="idx < currentSlide" class="h-full w-full rounded-full bg-white/75"></div>
              <!-- Текущий слайд: плавная CSS-анимация 60fps без лагов -->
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
  <!-- ВАРИАНТ S2: Контейнерный со скругленными углами (по скриншоту + затемнение и текст) -->
  <!-- ======================================================================= -->
  <section
    v-else-if="variant === 2"
    class="w-full bg-white pt-2 sm:pt-3 pb-0 touch-pan-y"
    @touchstart.passive="handleTouchStart"
    @touchmove.passive="handleTouchMove"
    @touchend="handleTouchEnd"
  >
    <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
      <div
        class="relative w-full overflow-hidden bg-[#07101C] text-white min-h-[480px] h-[calc(100svh-140px)] max-h-[660px] flex flex-col justify-end"
        :class="matchHeaderRadius ? 'rounded-[20px]' : 'rounded-md'"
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
          <!-- Затемнение в нижней части изображения, продленное вверх для мобильной читаемости -->
          <div
            class="absolute inset-0 pointer-events-none"
            style="background: linear-gradient(180deg, rgba(7,16,28,0.02) 0%, rgba(7,16,28,0.34) 36%, rgba(7,16,28,0.85) 70%, #07101C 100%);"
          ></div>
        </div>

        <div class="relative z-10 w-full px-4 sm:px-10 pb-5 sm:pb-8 pt-10">
          <h1 class="text-[17px] leading-[1.24] sm:text-2xl lg:text-[32px] xl:text-[34px] sm:leading-[1.28] font-bold text-white tracking-tight max-w-3xl pb-0.5 line-clamp-2 sm:line-clamp-none">
            {{ currentSlideItem.title }}
          </h1>

          <div class="mt-2.5 sm:mt-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-5 lg:gap-10">
            <p class="text-slate-200 text-xs sm:text-sm lg:text-base leading-relaxed max-w-2xl">
              {{ currentSlideItem.description }}
            </p>

            <div class="flex flex-nowrap items-center gap-2.5 sm:gap-3 flex-shrink-0">
              <span
                v-if="currentSlideItem.routeLink"
                class="inline-block bg-[#0093CB] text-white font-semibold rounded-sm text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5 whitespace-nowrap cursor-default select-none"
              >
                {{ currentSlideItem.buttonText || 'Подробнее' }}
              </span>
              <a
                href="#directions"
                class="inline-block border border-white/35 hover:border-white text-white font-medium rounded-sm transition-colors text-xs sm:text-sm px-3.5 sm:px-4 py-2 sm:py-2.5 whitespace-nowrap"
              >
                Все направления
              </a>
            </div>
          </div>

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
      </div>
    </div>
  </section>

  <!-- ======================================================================= -->
  <!-- ВАРИАНТ S3: Морской контейнерный (только десктоп, без мобайла)         -->
  <!-- ======================================================================= -->
  <section
    v-else
    class="hidden md:block w-full bg-white pt-3 sm:pt-4 pb-0 touch-pan-y"
    @touchstart.passive="handleTouchStart"
    @touchmove.passive="handleTouchMove"
    @touchend="handleTouchEnd"
  >
    <div class="max-w-[1360px] mx-auto px-0 sm:px-6 lg:px-10">
      <div class="relative w-full overflow-hidden sm:rounded-[24px] bg-[#07101C] text-white min-h-[380px] sm:h-[440px] flex flex-col justify-end">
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
            style="background: linear-gradient(180deg, rgba(7,16,28,0.06) 0%, rgba(7,16,28,0.36) 40%, rgba(7,16,28,0.86) 76%, #07101C 100%);"
          ></div>
        </div>

        <div class="relative z-10 w-full px-4 sm:px-10 pb-5 sm:pb-7 pt-10">
          <h1 class="text-[17px] leading-[1.24] sm:text-2xl lg:text-[30px] sm:leading-[1.26] font-bold text-white tracking-tight max-w-3xl pb-0.5 line-clamp-2 sm:line-clamp-none">
            {{ currentSlideItem.title }}
          </h1>

          <div class="mt-2.5 sm:mt-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-10">
            <p class="text-slate-200 text-xs sm:text-sm lg:text-[15px] leading-relaxed max-w-2xl">
              {{ currentSlideItem.description }}
            </p>

            <div class="flex flex-nowrap items-center gap-2.5 sm:gap-3 flex-shrink-0">
              <span
                v-if="currentSlideItem.routeLink"
                class="inline-block bg-[#0093CB] text-white font-semibold rounded-[8px] text-xs sm:text-sm px-4 sm:px-5 py-2.5 whitespace-nowrap cursor-default select-none"
              >
                {{ currentSlideItem.buttonText || 'Подробнее' }}
              </span>
              <a
                href="#directions"
                class="inline-block border border-white/35 hover:border-white text-white font-medium rounded-[8px] transition-colors text-xs sm:text-sm px-3.5 sm:px-4 py-2.5 whitespace-nowrap"
              >
                Все направления
              </a>
            </div>
          </div>

          <div class="mt-5 sm:mt-6 w-full flex items-center gap-3 sm:gap-4">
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
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const props = defineProps({
  variant: {
    type: Number,
    default: 1 // 1 = Полноформатный (без рамок), 2 = Контейнерный со скруглением (по скриншоту), 3 = Морской контейнерный
  },
  matchHeaderRadius: {
    type: Boolean,
    default: false
  },
  headerVariant: {
    type: Number,
    default: 1
  }
})

const s1HeightClass = computed(() => {
  if (props.headerVariant === 4) return 'h-[calc(100dvh-64px)] md:h-[100svh]'
  if (props.headerVariant === 2) return 'h-[calc(100dvh-64px)] md:h-[calc(100svh-65px)]'
  if (props.headerVariant === 3) return 'h-[calc(100dvh-64px)] md:h-[calc(100svh-107px)]'
  return 'h-[calc(100dvh-64px)] md:h-[calc(100svh-98px)]'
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
    title: 'РАДИОМА — профессиональная радиосвязь и навигация с 1995 года',
    description: 'Отечественный производитель и системный интегратор ведомственных комплексов и систем связи.',
    buttonText: 'О компании',
    routeLink: '/redesign/directions/suds-ais',
    image: `${baseUrl}images/pome/dscf2.jpg`
  },
  {
    id: 'suds-ais',
    title: 'Оборудование систем управления движением судов (СУДС — АИС)',
    description: 'Береговое и судовое оборудование АИС, лоцманские комплексы и системы.',
    buttonText: 'Подробнее',
    routeLink: '/redesign/directions/suds-ais',
    image: `${baseUrl}images/pome/dscf18.jpg`
  },
  {
    id: 'gmssb',
    title: 'Системы глобальной морской связи при бедствии (ГМССБ)',
    description: 'Комплексные береговые и судовые технические решения для несения непрерывной радиовахты в морских районах А1, А2 и А3, включая акваторию СМП.',
    buttonText: 'Подробнее',
    routeLink: '/redesign/directions/gmssb',
    image: `${baseUrl}images/pome/dscf05.jpg`
  },
  {
    id: 'marine-radio',
    title: 'Радиостанции для морского и речного флота',
    description: 'Береговые и судовые радиостанции (ПВ-КВ/УКВ) и носимые трансиверы морского и речного диапазонов частот, антенны и блоки питания.',
    buttonText: 'Подробнее',
    routeLink: '/redesign/directions/marine-radio',
    image: `${baseUrl}images/pome/dscf1.jpg`
  },
  {
    id: 'trunking',
    title: 'Системы подвижной радиосвязи (PMR/LMR)',
    description: 'Современное оборудование радиосвязи и навигации, в том числе собственного производства на территории Российской Федерации.',
    buttonText: 'Подробнее',
    routeLink: '/redesign/directions/trunking',
    image: `${baseUrl}images/pome/dscf15.jpg`
  }
]

const currentSlideItem = computed(() => slides[currentSlide.value])

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % slides.length
  animEpoch.value += 1
}

function prevSlide() {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length
  animEpoch.value += 1
}

function setSlide(idx) {
  currentSlide.value = idx
  animEpoch.value += 1
}

function togglePlayPause() {
  isUserPaused.value = !isUserPaused.value
}

let touchStartX = 0
let touchStartY = 0
let touchEndX = 0
let touchEndY = 0

function handleTouchStart(e) {
  if (!e.touches || !e.touches.length) return
  touchStartX = e.touches[0].clientX
  touchStartY = e.touches[0].clientY
  touchEndX = touchStartX
  touchEndY = touchStartY
  isHovered.value = true
}

function handleTouchMove(e) {
  if (!e.touches || !e.touches.length) return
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
</style>
