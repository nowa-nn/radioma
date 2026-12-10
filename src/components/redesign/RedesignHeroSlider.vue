<template>
  <section
    class="w-full relative overflow-hidden bg-[#09121c] text-white touch-pan-y h-screen min-h-[580px] h-[100dvh]"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    @touchstart.passive="handleTouchStart"
    @touchmove.passive="handleTouchMove"
    @touchend="handleTouchEnd"
  >
    <!-- Фоновые изображения: локальный нейтральный градиент только под текстом, чистая правая/основная часть фото (DTC Codan) -->
    <div
      v-for="(slide, idx) in slides"
      :key="slide.id"
      class="absolute inset-0 w-full h-full bg-[#09121c] transition-opacity duration-700 ease-in-out pointer-events-none"
      :class="currentSlide === idx ? 'opacity-100 z-0' : 'opacity-0 -z-10'"
    >
      <div
        :class="slide.imageWrapperClass || 'absolute inset-0 w-full h-full'"
        :style="slide.id === 'company-overview' ? {
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 14%, black 32%, black 100%)',
          maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 14%, black 32%, black 100%)'
        } : {}"
      >
        <img
          :src="slide.image"
          :alt="slide.title"
          :class="slide.imageClass || 'w-full h-full object-cover object-center'"
          :loading="idx === 0 ? 'eager' : 'lazy'"
          :fetchpriority="idx === 0 ? 'high' : 'low'"
        />

        <!-- На мобильном для первого слайда: мягкий верхний переход -->
        <div
          v-if="slide.id === 'company-overview'"
          class="lg:hidden absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#09121c] via-[#09121c]/70 to-transparent pointer-events-none"
        ></div>

        <!-- На десктопе для первого слайда: мягкий стык слева -->
        <div
          v-if="slide.id === 'company-overview'"
          class="hidden lg:block absolute inset-y-0 left-0 w-72 bg-gradient-to-r from-[#09121c] via-[#09121c]/80 to-transparent pointer-events-none"
        ></div>
      </div>

      <!-- На мобильном для первого слайда: градиент под текстовой областью -->
      <div
        v-if="slide.id === 'company-overview'"
        class="lg:hidden absolute inset-0 bg-gradient-to-b from-[#09121c]/88 via-[#09121c]/60 to-transparent pointer-events-none"
      ></div>

      <!-- Для остальных слайдов: короткий направленный нейтральный градиент строго под текстовый блок (правая часть фото чистая) -->
      <div
        v-if="slide.id !== 'company-overview'"
        class="absolute inset-y-0 left-0 w-full sm:w-[68%] lg:w-[56%] bg-gradient-to-r from-[#09121c]/85 via-[#09121c]/55 to-transparent pointer-events-none"
      ></div>
    </div>

    <!-- Контент поверх изображения (учет высоты фиксированного полупрозрачного хедера) -->
    <div class="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center pt-16 sm:pt-20">
      <div class="w-full max-w-none sm:max-w-2xl text-left space-y-5">
        <h1
          class="font-bold text-white tracking-tight leading-tight text-[22px] min-[400px]:text-2xl sm:text-4xl lg:text-5xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
          v-html="currentSlideItem.titleHtml || currentSlideItem.title"
        ></h1>

        <p class="text-slate-100 sm:text-white/95 leading-relaxed font-normal w-full max-w-none sm:max-w-xl text-base sm:text-lg drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
          {{ currentSlideItem.description }}
        </p>

        <div class="pt-3">
          <a
            v-if="currentSlideItem.link.startsWith('#')"
            :href="currentSlideItem.link"
            class="inline-block bg-[#0093CB] hover:bg-[#007EAF] text-white font-semibold rounded-sm transition-colors duration-150 cursor-pointer text-sm px-6 py-3"
            @click="handleLinkClick(currentSlideItem.link, $event)"
          >
            {{ currentSlideItem.buttonText || 'Подробнее' }}
          </a>
          <router-link
            v-else
            :to="currentSlideItem.link"
            class="inline-block bg-[#0093CB] hover:bg-[#007EAF] text-white font-semibold rounded-sm transition-colors duration-150 text-sm px-6 py-3"
          >
            {{ currentSlideItem.buttonText || 'Подробнее' }}
          </router-link>
        </div>
      </div>

      <!-- Панель управления слайдером в стиле TAIT Communications: кнопка Play/Pause + точки с изменением размера и цвета активности -->
      <div class="pt-8 sm:pt-10 flex items-center gap-3.5">
        <button
          type="button"
          class="w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150 cursor-pointer focus:outline-none"
          :class="isUserPaused
            ? 'bg-[#575A5D] text-white hover:bg-[#2B2E30]'
            : 'bg-[#0093CB] text-white hover:bg-[#007EAF]'"
          :aria-label="isUserPaused ? 'Возобновить показ слайдов' : 'Приостановить показ слайдов'"
          :title="isUserPaused ? 'Воспроизвести' : 'Пауза'"
          @click="togglePlayPause"
        >
          <!-- Иконка Play (когда на паузе) -->
          <svg v-if="isUserPaused" class="w-3.5 h-3.5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
          <!-- Иконка Pause (когда воспроизводится) -->
          <svg v-else class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
          </svg>
        </button>

        <!-- Точки пагинации: неактивные 8px серые/полупрозрачные, активная 14px ярко-голубая с белым кольцом -->
        <div class="flex items-center gap-2.5" role="tablist" aria-label="Выбор слайда">
          <button
            v-for="(slide, idx) in slides"
            :key="slide.id"
            type="button"
            role="tab"
            :aria-selected="currentSlide === idx"
            :aria-label="`Перейти к слайду ${idx + 1}`"
            class="rounded-full transition-all duration-200 cursor-pointer focus:outline-none"
            :class="currentSlide === idx
              ? 'w-3.5 h-3.5 bg-[#0093CB] ring-2 ring-white'
              : 'w-2 h-2 bg-white/45 hover:bg-white/80'"
            @click="setSlide(idx)"
          ></button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const currentSlide = ref(0)
const isUserPaused = ref(false)
let timer = null
const baseUrl = import.meta.env.BASE_URL

const slides = [
  {
    id: 'company-overview',
    title: 'РАДИОМА – профессиональная радиосвязь и навигация с 1995 года',
    titleHtml: 'РАДИОМА – профессиональная<br class="sm:hidden" /> радиосвязь и&nbsp;навигация<br /> <span class="whitespace-nowrap">с&nbsp;1995&nbsp;года</span>',
    description: 'Отечественный производитель и системный интегратор ведомственных комплексов и систем связи.',
    buttonText: 'О компании',
    link: '#about',
    image: `${baseUrl}images/pome/dscf2.jpg`,
    imageWrapperClass: 'absolute inset-x-0 bottom-0 h-[58%] lg:inset-y-0 lg:h-full lg:right-0 lg:left-auto lg:w-[65%] xl:w-[60%]',
    imageClass: 'w-full h-full object-cover object-center lg:object-left'
  },
  {
    id: 'suds-ais',
    title: 'Оборудование систем управления движения судов',
    titleHtml: 'Оборудование систем <br class="sm:hidden" />управления движения судов',
    description: 'Береговое и судовое оборудование АИС, лоцманские комплексы и системы.',
    buttonText: 'Подробнее',
    link: '/redesign/directions/suds-ais',
    image: `${baseUrl}images/pome/dscf18.jpg`
  },
  {
    id: 'gmssb',
    title: 'Системы и оборудование глобальной морской связи при бедствии',
    titleHtml: 'Системы и оборудование глобальной <br class="sm:hidden" />морской связи при бедствии',
    description: 'Комплексные береговые и судовые технические решения для несения непрерывной радиовахты в морских районах А1, А2 и А3, включая акваторию СМП.',
    buttonText: 'Подробнее',
    link: '/redesign/directions/gmssb',
    image: `${baseUrl}images/pome/dscf05.jpg`
  },
  {
    id: 'marine-radio',
    title: 'Радиостанции для морского и речного флота',
    titleHtml: 'Радиостанции для морского <br class="sm:hidden" />и речного флота',
    description: 'Береговые и судовые радиостанции (ПВ-КВ/УКВ) и носимые трансиверы морского и речного диапазонов частот, антенны и блоки питания.',
    buttonText: 'Подробнее',
    link: '/redesign/directions/marine-radio',
    image: `${baseUrl}images/pome/dscf1.jpg`
  },
  {
    id: 'trunking',
    title: 'Профессиональные системы и оборудование подвижной радиосвязи (PMR/LMR)',
    titleHtml: 'Профессиональные системы и оборудование <br class="sm:hidden" />подвижной радиосвязи (PMR/LMR)',
    description: 'Современное оборудование радиосвязи и навигации, в том числе собственного производства на территории Российской Федерации.',
    buttonText: 'Подробнее',
    link: '/redesign/directions/trunking',
    image: `${baseUrl}images/pome/dscf15.jpg`
  }
]

const currentSlideItem = computed(() => slides[currentSlide.value])

function handleLinkClick(hash, event) {
  if (event) {
    event.preventDefault()
  }
  const target = document.querySelector(hash)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' })
    window.history.pushState(null, '', hash)
    return
  }
  router.push({ path: '/redesign', hash })
}

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % slides.length
}

function prevSlide() {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length
}

function setSlide(index) {
  currentSlide.value = index
  if (!isUserPaused.value) {
    startAutoplay()
  }
}

function togglePlayPause() {
  isUserPaused.value = !isUserPaused.value
  if (isUserPaused.value) {
    stopAutoplay()
  } else {
    startAutoplay()
  }
}

function handleMouseEnter() {
  stopAutoplay()
}

function handleMouseLeave() {
  if (!isUserPaused.value) {
    startAutoplay()
  }
}

let touchStartX = 0
let touchStartY = 0
let touchEndX = 0
let touchEndY = 0

function handleTouchStart(e) {
  if (!e.touches || e.touches.length === 0) return
  touchStartX = e.touches[0].clientX
  touchStartY = e.touches[0].clientY
  touchEndX = touchStartX
  touchEndY = touchStartY
  stopAutoplay()
}

function handleTouchMove(e) {
  if (!e.touches || e.touches.length === 0) return
  touchEndX = e.touches[0].clientX
  touchEndY = e.touches[0].clientY
}

function handleTouchEnd() {
  const deltaX = touchEndX - touchStartX
  const deltaY = touchEndY - touchStartY
  const minSwipeDistance = 40

  if (Math.abs(deltaX) > minSwipeDistance && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
    if (deltaX < 0) {
      nextSlide()
    } else {
      prevSlide()
    }
  }
  if (!isUserPaused.value) {
    startAutoplay()
  }
}

function startAutoplay() {
  stopAutoplay()
  if (isUserPaused.value) return
  timer = setInterval(() => {
    nextSlide()
  }, 7000)
}

function stopAutoplay() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

onMounted(() => {
  slides.forEach(slide => {
    const img = new Image()
    img.src = slide.image
  })
  startAutoplay()
})

onUnmounted(() => {
  stopAutoplay()
})
</script>
