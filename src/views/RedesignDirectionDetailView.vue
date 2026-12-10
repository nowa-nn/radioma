<template>
  <div class="min-h-screen bg-white font-sans antialiased text-[#2B2E30] flex flex-col relative">
    <!-- Сквозное полупрозрачное верхнее меню -->
    <RedesignHeader />

    <main class="flex-grow">
      <!-- Темная входная полоса под полупрозрачное меню + крошки + главный баннер направления -->
      <div class="bg-[#1B2228] text-white pt-20 sm:pt-24 pb-10 sm:pb-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav class="flex items-center gap-2 text-xs text-slate-400 mb-6 flex-wrap">
            <router-link to="/redesign" class="hover:text-white transition-colors">Главная</router-link>
            <span>/</span>
            <router-link :to="{ path: '/redesign', hash: '#directions' }" class="hover:text-white transition-colors">
              Направления деятельности
            </router-link>
            <span>/</span>
            <span class="text-slate-200 font-medium truncate max-w-xs sm:max-w-md">
              {{ direction ? direction.shortTitle : 'Загрузка...' }}
            </span>
          </nav>

          <div v-if="direction" class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            <!-- Левая ярко-синяя плашка с названием и лидом -->
            <div
              class="p-6 sm:p-9 flex flex-col justify-center bg-[#0093CB] text-white"
              :class="gallerySlides.length ? 'lg:col-span-6 xl:col-span-7' : 'lg:col-span-12'"
            >
              <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight mb-4 [text-wrap:balance]">
                {{ formatHeading(direction.title) }}
              </h1>
              <p class="text-sm sm:text-base lg:text-lg text-white/95 leading-relaxed">
                {{ direction.lead }}
              </p>
            </div>

            <!-- Правая карточка: фотослайдер направления с Play/Pause и активными точками (TAIT style) -->
            <div
              v-if="gallerySlides.length"
              class="lg:col-span-6 xl:col-span-5 bg-[#2B2E30] overflow-hidden flex flex-col select-none"
              @mouseenter="stopGalleryAutoplay"
              @mouseleave="handleGalleryMouseLeave"
              @touchstart.passive="handleGalleryTouchStart"
              @touchend="handleGalleryTouchEnd"
            >
              <div class="relative h-[220px] sm:h-[280px] lg:flex-1 lg:min-h-[260px] bg-[#14171A] overflow-hidden">
                <div
                  v-for="(slide, sIdx) in gallerySlides"
                  :key="slide.src"
                  class="absolute inset-0 w-full h-full transition-opacity duration-500 ease-in-out"
                  :class="currentPhoto === sIdx ? 'opacity-100 z-0' : 'opacity-0 -z-10 pointer-events-none'"
                >
                  <img
                    :src="`${baseUrl}${slide.src}`"
                    :alt="slide.caption || direction.title"
                    class="w-full h-full object-cover object-center"
                  />
                  <div class="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#14171A]/75 to-transparent pointer-events-none"></div>
                </div>

                <!-- Чистые прозрачные стрелки (без круглых подложек) -->
                <template v-if="gallerySlides.length > 1">
                  <button
                    type="button"
                    class="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2 text-white/80 hover:text-white transition-colors cursor-pointer drop-shadow"
                    aria-label="Предыдущее фото"
                    @click="prevPhoto"
                  >
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    class="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2 text-white/80 hover:text-white transition-colors cursor-pointer drop-shadow"
                    aria-label="Следующее фото"
                    @click="nextPhoto"
                  >
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  <!-- Play/Pause + точки -->
                  <div class="absolute bottom-3 left-4 z-10 flex items-center gap-2.5">
                    <button
                      type="button"
                      class="w-6 h-6 rounded-full flex items-center justify-center transition-colors cursor-pointer"
                      :class="isGalleryPaused ? 'bg-[#575A5D] text-white' : 'bg-[#0093CB] text-white'"
                      :aria-label="isGalleryPaused ? 'Воспроизвести фото' : 'Пауза'"
                      @click="toggleGalleryPause"
                    >
                      <svg v-if="isGalleryPaused" class="w-3 h-3 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      <svg v-else class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                      </svg>
                    </button>

                    <button
                      v-for="(_, sIdx) in gallerySlides"
                      :key="sIdx"
                      type="button"
                      class="rounded-full transition-all duration-200 cursor-pointer"
                      :class="currentPhoto === sIdx ? 'w-3 h-3 bg-[#0093CB] ring-2 ring-white' : 'w-2 h-2 bg-white/50 hover:bg-white/85'"
                      :aria-label="`Фото ${sIdx + 1}`"
                      @click="setPhoto(sIdx)"
                    ></button>
                  </div>
                </template>
              </div>

              <!-- Подпись под фото на графитово-серой плашке #2B2E30 -->
              <div class="bg-[#2B2E30] text-slate-200 px-4 py-3 flex items-center justify-between gap-3 min-h-[46px]">
                <span class="text-xs leading-snug">
                  {{ activePhotoItem?.caption || direction.imageCaption || direction.shortTitle }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Основной контент: чередование белых и серых плашек для четкого разделения подразделов -->
      <div v-if="direction" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <!-- Левая колонка -->
          <div class="lg:col-span-8 space-y-10">
            <!-- 1. Профиль деятельности (белый фон с четким заголовком) -->
            <section class="space-y-4">
              <h2 class="text-xl sm:text-2xl font-bold text-[#2B2E30] border-b-2 border-[#0093CB] pb-3 [text-wrap:balance]">
                {{ formatHeading(direction.overviewTitle || 'О направлении и опыте компании') }}
              </h2>
              <div class="space-y-3.5 text-sm sm:text-base text-[#2B2E30] leading-relaxed">
                <p v-for="(paragraph, idx) in direction.overview" :key="idx">
                  {{ paragraph }}
                </p>
              </div>
            </section>

            <!-- 2. Ключевые инженерные решения (серая плашка #F3F3F4 с графитовыми/синими акцентами, без матрешки рамок) -->
            <section class="bg-[#F3F3F4] p-6 sm:p-8 space-y-5">
              <h2 class="text-xl sm:text-2xl font-bold text-[#2B2E30] border-b border-slate-300 pb-3 [text-wrap:balance]">
                {{ formatHeading(direction.capabilitiesTitle || 'Инженерные решения и состав работ') }}
              </h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                <div
                  v-for="(item, idx) in direction.capabilities"
                  :key="idx"
                  class="p-5 bg-white border-l-2 border-[#0093CB] space-y-2"
                >
                  <h3 class="text-sm font-bold text-[#2B2E30] leading-snug [text-wrap:balance]">
                    {{ formatHeading(item.title) }}
                  </h3>
                  <p class="text-xs sm:text-sm text-[#575A5D] leading-relaxed">
                    {{ item.description }}
                  </p>
                </div>
              </div>
            </section>

            <!-- 3. Номенклатура оборудования (прототип карточек каталога для будущих продаж) -->
            <section class="space-y-5">
              <h2 class="text-xl sm:text-2xl font-bold text-[#2B2E30] border-b border-slate-200 pb-3 [text-wrap:balance]">
                {{ formatHeading('Применяемое оборудование и аппаратура') }}
              </h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                <div
                  v-for="(equip, idx) in direction.equipment"
                  :key="idx"
                  class="p-5 bg-[#F3F3F4] border-t-2 border-[#575A5D] hover:border-[#0093CB] flex flex-col justify-between transition-colors"
                >
                  <div>
                    <h3 class="text-base font-bold text-[#2B2E30] [text-wrap:balance]">
                      {{ formatHeading(equip.name) }}
                    </h3>
                    <div class="text-xs font-semibold text-[#0093CB] mt-1 mb-2.5">
                      {{ equip.type }}
                    </div>
                    <p class="text-xs sm:text-sm text-[#575A5D] leading-relaxed">
                      {{ equip.description }}
                    </p>
                  </div>
                  <div class="pt-4 mt-4 border-t border-slate-300/70 flex items-center justify-between gap-2">
                    <span class="text-xs text-[#575A5D]">Поставка под заказ / со склада</span>
                    <button
                      type="button"
                      class="text-xs font-bold text-[#0093CB] hover:text-[#007EAF] transition-colors cursor-pointer"
                      @click="openEquipmentModal(equip.name)"
                    >
                      Запросить цену →
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <!-- 4. Нормативно-техническая база (без зеленых галочек, строгие прямоугольные маркеры) -->
            <section class="bg-[#F3F3F4] p-6 sm:p-8 space-y-4">
              <h2 class="text-xl sm:text-2xl font-bold text-[#2B2E30] border-b border-slate-300 pb-3 [text-wrap:balance]">
                {{ formatHeading('Нормативно-техническая база и сертификаты') }}
              </h2>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#2B2E30]">
                <li
                  v-for="(cert, idx) in direction.certifications"
                  :key="idx"
                  class="flex items-start gap-3 p-3 bg-white"
                >
                  <span class="w-2 h-2 bg-[#0093CB] flex-shrink-0 mt-1.5"></span>
                  <span class="font-medium text-[#2B2E30]">{{ cert }}</span>
                </li>
              </ul>
            </section>

            <div class="pt-4 flex items-center justify-between flex-wrap gap-4 border-t border-slate-200">
              <router-link
                :to="{ path: '/redesign', hash: '#directions' }"
                class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0093CB] hover:text-[#007EAF] transition-colors"
              >
                <span>←</span>
                <span>Ко всем направлениям деятельности</span>
              </router-link>
            </div>
          </div>

          <!-- Правая боковая колонка -->
          <aside class="lg:col-span-4 space-y-6">
            <div class="bg-[#2B2E30] text-white p-6 space-y-4 border-t-4 border-[#0093CB]">
              <h3 class="text-base font-bold text-white tracking-tight">
                Консультация и подбор оборудования
              </h3>
              <p class="text-xs text-slate-300 leading-relaxed">
                Специалисты компании «Радиома» подготовят технико-коммерческое предложение под ваш флот или береговой объект, рассчитают радиопокрытие и согласуют комплектацию с Регистром.
              </p>

              <div class="space-y-2 pt-1 text-xs">
                <a href="tel:+74957256006" class="block font-bold text-base text-white hover:text-[#7FD3F5] transition-colors">
                  +7 (495) 725-60-06
                </a>
                <a href="mailto:office@radioma.ru" class="block font-semibold text-[#7FD3F5] hover:text-white transition-colors">
                  office@radioma.ru
                </a>
              </div>

              <div class="pt-2">
                <button
                  type="button"
                  class="block w-full text-center bg-[#0093CB] hover:bg-[#007EAF] text-white text-xs font-semibold py-3 px-4 rounded-sm transition-colors cursor-pointer"
                  @click="openEquipmentModal('')"
                >
                  Запросить коммерческое предложение
                </button>
              </div>
            </div>

            <div class="bg-[#F3F3F4] p-6 space-y-3">
              <h3 class="text-xs font-bold uppercase tracking-wider text-[#2B2E30] border-b border-slate-300 pb-2.5">
                Другие направления
              </h3>
              <ul class="space-y-2 text-xs">
                <li v-for="item in otherDirections" :key="item.id">
                  <router-link
                    :to="`/redesign/directions/${item.id}`"
                    class="text-[#2B2E30] hover:text-[#0093CB] transition-colors flex items-center justify-between group py-1"
                  >
                    <span class="line-clamp-1">
                      {{ item.sidebarTitle || item.shortTitle }}
                    </span>
                    <span class="text-[#575A5D] group-hover:text-[#0093CB] transition-colors ml-2">→</span>
                  </router-link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>

      <!-- 404 направления -->
      <div v-else class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="bg-[#F3F3F4] p-10 text-center space-y-4">
          <h2 class="text-xl font-bold text-[#2B2E30]">Раздел не найден</h2>
          <p class="text-sm text-[#575A5D] max-w-md mx-auto">
            Запрошенное направление деятельности не найдено или адрес был изменен.
          </p>
          <div class="pt-2">
            <router-link
              :to="{ path: '/redesign', hash: '#directions' }"
              class="inline-block bg-[#0093CB] hover:bg-[#007EAF] text-white text-xs font-semibold px-5 py-2.5 rounded-sm transition-colors"
            >
              Вернуться к направлениям
            </router-link>
          </div>
        </div>
      </div>
    </main>

    <FeedbackModal
      v-model="isModalOpen"
      :subject="modalSubject"
    />

    <FooterSection />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import RedesignHeader from '../components/redesign/RedesignHeader.vue'
import FooterSection from '../components/FooterSection.vue'
import FeedbackModal from '../components/FeedbackModal.vue'
import directionsData from '../data/directions.json'

const baseUrl = import.meta.env.BASE_URL
const route = useRoute()
const isModalOpen = ref(false)
const selectedEquipment = ref('')
const currentPhoto = ref(0)
const isGalleryPaused = ref(false)
let galleryTimer = null
let touchStartX = 0

const directionId = computed(() => route.params.id)

const direction = computed(() => {
  return directionsData.find(item => item.id === directionId.value) || null
})

const modalSubject = computed(() => {
  if (selectedEquipment.value && direction.value) {
    return `${direction.value.shortTitle}: ${selectedEquipment.value}`
  }
  return direction.value ? direction.value.title : ''
})

function openEquipmentModal(equipName) {
  selectedEquipment.value = equipName || ''
  isModalOpen.value = true
}

const gallerySlides = computed(() => {
  if (!direction.value) return []
  if (Array.isArray(direction.value.gallery) && direction.value.gallery.length > 0) {
    return direction.value.gallery
  }
  if (direction.value.image) {
    return [{ src: direction.value.image, caption: direction.value.imageCaption || direction.value.shortTitle }]
  }
  return []
})

const activePhotoItem = computed(() => gallerySlides.value[currentPhoto.value] || gallerySlides.value[0] || null)

const otherDirections = computed(() => {
  return directionsData.filter(item => item.id !== directionId.value)
})

function formatHeading(text) {
  if (!text) return ''
  return text
    .replace(/\(СУДС\s*-\s*АИС\)/g, '(СУДС\u00A0-\u00A0АИС)')
    .replace(/\s+-\s+/g, '\u00A0-\u00A0')
    .replace(/\s+(А|B|В|С|А1|А2|А3)$/g, '\u00A0$1')
    .replace(/\s+(и|в|с|к|о|у|а|на|по|от|до|из|за|для|при)\s+/gi, ' $1\u00A0')
    .replace(/\s+(работ|связи|флота|судов|судна)$/gi, '\u00A0$1')
}

function nextPhoto() {
  if (gallerySlides.value.length <= 1) return
  currentPhoto.value = (currentPhoto.value + 1) % gallerySlides.value.length
}

function prevPhoto() {
  if (gallerySlides.value.length <= 1) return
  currentPhoto.value = (currentPhoto.value - 1 + gallerySlides.value.length) % gallerySlides.value.length
}

function setPhoto(index) {
  currentPhoto.value = index
  if (!isGalleryPaused.value) {
    startGalleryAutoplay()
  }
}

function toggleGalleryPause() {
  isGalleryPaused.value = !isGalleryPaused.value
  if (isGalleryPaused.value) {
    stopGalleryAutoplay()
  } else {
    startGalleryAutoplay()
  }
}

function handleGalleryMouseLeave() {
  if (!isGalleryPaused.value) {
    startGalleryAutoplay()
  }
}

function startGalleryAutoplay() {
  stopGalleryAutoplay()
  if (isGalleryPaused.value || gallerySlides.value.length <= 1) return
  galleryTimer = setInterval(() => {
    nextPhoto()
  }, 6000)
}

function stopGalleryAutoplay() {
  if (galleryTimer) {
    clearInterval(galleryTimer)
    galleryTimer = null
  }
}

function handleGalleryTouchStart(e) {
  if (e.touches && e.touches.length) {
    touchStartX = e.touches[0].clientX
  }
}

function handleGalleryTouchEnd(e) {
  if (!e.changedTouches || !e.changedTouches.length) return
  const diff = touchStartX - e.changedTouches[0].clientX
  if (Math.abs(diff) > 40) {
    if (diff > 0) nextPhoto()
    else prevPhoto()
  }
}

watch(() => route.params.id, () => {
  currentPhoto.value = 0
  isGalleryPaused.value = false
  startGalleryAutoplay()
  window.scrollTo({ top: 0, behavior: 'smooth' })
})

onMounted(() => {
  startGalleryAutoplay()
  window.scrollTo({ top: 0 })
})

onUnmounted(() => {
  stopGalleryAutoplay()
})
</script>
