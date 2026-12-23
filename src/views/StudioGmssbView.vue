<template>
  <div class="min-h-screen antialiased flex flex-col relative bg-[#F1F3F5] text-[#2B2E30] prism-font-active">
    <StudioHeader
      :variant="4"
      :overlay-hero="false"
      :hero-dark="false"
      :shop-enabled="!prodMode"
      :prod-mode="prodMode"
    />

    <main class="flex-grow pb-12 sm:pb-16 pt-8 sm:pt-12">
      <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8 sm:space-y-10">
        <!-- Хлебные крошки -->
        <nav class="flex items-center gap-2 text-xs text-[#575A5D] flex-wrap" aria-label="Хлебные крошки">
          <router-link :to="prodMode ? '/' : '/studio'" class="hover:text-[#0093CB] transition-colors">Главная</router-link>
          <span class="text-slate-400">/</span>
          <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#directions' }" class="hover:text-[#0093CB] transition-colors">
            Направления деятельности
          </router-link>
          <span class="text-slate-400">/</span>
          <span class="text-[#2B2E30] font-semibold">
            {{ direction.shortTitle }}
          </span>
        </nav>

        <!-- Верхний блок: заголовок + слайдер изображений единым блоком без зазора -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch rounded-md overflow-hidden">
          <div class="order-2 lg:order-1 lg:col-span-6 bg-[#1B2228] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div>
              <h1 class="text-2xl sm:text-3xl lg:text-[34px]/[1.2] font-bold text-white tracking-[-0.03em]">
                {{ direction.title }}
              </h1>
              <p class="mt-4 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                {{ direction.lead }}
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                class="bg-[#0093CB] hover:bg-[#007EAF] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-sm transition-colors cursor-pointer"
                @click="isModalOpen = true"
              >
                Запросить коммерческое предложение
              </button>
              <a
                href="tel:+74957256006"
                class="border border-white/30 hover:border-white text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-sm transition-colors"
              >
                +7 (495) 725-6006
              </a>
            </div>
          </div>

          <!-- Слайдер изображений в стиле /studio -->
          <div
            class="order-1 lg:order-2 lg:col-span-6 bg-[#1B2228] overflow-hidden flex flex-col select-none touch-pan-y"
            @touchstart.passive="handleTouchStart"
            @touchmove.passive="handleTouchMove"
            @touchend="handleTouchEnd"
          >
            <div class="relative flex-1 min-h-[260px] sm:min-h-[340px] overflow-hidden">
              <Transition name="prism-slide">
                <div :key="activeSlide.src" class="absolute inset-0 -bottom-px w-full pointer-events-none">
                  <img
                    :src="`${baseUrl}${activeSlide.src}`"
                    :alt="activeSlide.caption || direction.title"
                    class="block w-full h-full object-cover object-center prism-hero-media"
                  />
                  <div
                    class="absolute inset-x-0 top-0 -bottom-px pointer-events-none"
                    style="background: linear-gradient(180deg, rgba(27,34,40,0.04) 0%, rgba(27,34,40,0.2) 55%, rgba(27,34,40,0.92) 92%, #1B2228 100%);"
                  ></div>
                </div>
              </Transition>

              <!-- Подпись + полосы прогресс-бара поверх нижнего затемнения -->
              <div class="absolute inset-x-0 bottom-0 z-10 px-5 pb-4 pt-8">
                <Transition name="prism-copy" mode="out-in">
                  <div :key="activeSlide.src" class="flex items-end justify-between gap-4 mb-3">
                    <p class="text-xs sm:text-sm text-white/95 leading-snug">
                      {{ activeSlide.caption }}
                    </p>
                    <span class="text-[11px] font-mono text-white/70 flex-shrink-0">
                      {{ currentSlide + 1 }} / {{ gallerySlides.length }}
                    </span>
                  </div>
                </Transition>

                <div class="w-full flex items-center gap-3">
                  <div class="flex-1 grid gap-1 sm:gap-2" :style="{ gridTemplateColumns: `repeat(${gallerySlides.length}, minmax(0, 1fr))` }" role="tablist" aria-label="Слайды направления">
                    <button
                      v-for="(slide, idx) in gallerySlides"
                      :key="slide.src"
                      type="button"
                      role="tab"
                      :aria-selected="currentSlide === idx"
                      :aria-label="`Изображение ${idx + 1}`"
                      class="py-2 -my-2 cursor-pointer focus:outline-none group"
                      @click="setSlide(idx)"
                    >
                      <div class="w-full h-[3px] rounded-full bg-white/25 group-hover:bg-white/40 transition-colors overflow-hidden">
                        <div v-if="idx < currentSlide" class="h-full w-full rounded-full bg-white/75"></div>
                        <div
                          v-else-if="idx === currentSlide"
                          :key="`${currentSlide}-${animEpoch}`"
                          class="h-full rounded-full bg-white/85 hero-progress-fill"
                          :style="{ animationPlayState: isPaused ? 'paused' : 'running' }"
                          @animationend="nextSlide"
                        ></div>
                      </div>
                    </button>
                  </div>

                  <button
                    type="button"
                    class="flex-shrink-0 p-1 text-white/55 hover:text-white transition-colors cursor-pointer focus:outline-none"
                    :aria-label="isPaused ? 'Возобновить' : 'Пауза'"
                    @click="isPaused = !isPaused"
                  >
                    <svg v-if="isPaused" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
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

        <!-- Основная сетка контента -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <!-- Левая колонка -->
          <div class="lg:col-span-8 space-y-6 sm:space-y-8">
            <!-- 1. О направлении и опыте компании -->
            <section class="bg-white border border-slate-200/80 rounded-md p-6 sm:p-8">
              <h2 class="text-xl sm:text-2xl font-bold text-[#2B2E30] tracking-[-0.02em] mb-4">
                {{ direction.overviewTitle || 'О направлении и опыте компании' }}
              </h2>
              <div class="space-y-3.5 text-sm sm:text-[15px] text-[#2B2E30] leading-relaxed">
                <p v-for="(paragraph, idx) in direction.overview" :key="idx">
                  {{ paragraph }}
                </p>
              </div>
            </section>

            <!-- 2. Инженерные решения и состав работ (или структурированный блок из документа) -->
            <section v-if="direction.richSections && direction.richSections.length" class="space-y-4">
              <div class="bg-white border border-slate-200/80 rounded-md p-6 sm:p-8 space-y-6">
                <div class="space-y-3">
                  <h2 class="text-xl sm:text-2xl font-bold text-[#2B2E30] tracking-[-0.02em]">
                    {{ direction.capabilitiesTitle || 'Инженерные решения и состав работ' }}
                  </h2>
                  <p v-if="direction.capabilitiesIntro" class="text-sm sm:text-[15px] text-[#2B2E30] leading-relaxed">
                    {{ direction.capabilitiesIntro }}
                  </p>
                </div>

                <div class="space-y-5 pt-2 border-t border-slate-100">
                  <div
                    v-for="(sec, sIdx) in direction.richSections"
                    :key="sIdx"
                    class="space-y-2.5"
                  >
                    <h3 class="text-base sm:text-lg font-bold text-[#2B2E30] leading-snug">
                      {{ sec.title }}
                    </h3>
                    <ul class="space-y-2 text-xs sm:text-sm text-[#2B2E30] leading-relaxed list-disc pl-5 marker:text-[#0093CB]">
                      <li v-for="(item, iIdx) in sec.items" :key="iIdx">
                        <span v-if="item.boldPrefix" class="font-semibold">{{ item.boldPrefix }}</span><span>{{ item.text }}</span>
                        <a
                          v-if="item.linkUrl"
                          :href="item.linkUrl"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="inline-flex items-center gap-1.5 ml-2 mt-1 sm:mt-0 px-3 py-1 bg-[#0093CB] hover:bg-[#007EAF] text-white text-xs font-semibold rounded-sm transition-colors align-middle"
                        >
                          <span>{{ item.linkLabel || item.linkUrl }}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
            <section v-else class="space-y-4">
              <h2 class="text-xl sm:text-2xl font-bold text-[#2B2E30] tracking-[-0.02em]">
                {{ direction.capabilitiesTitle || 'Инженерные решения и состав работ' }}
              </h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  v-for="(item, idx) in direction.capabilities"
                  :key="idx"
                  class="bg-white border border-slate-200/80 rounded-md p-5 sm:p-6 space-y-2"
                >
                  <h3 class="text-sm sm:text-[15px] font-bold text-[#2B2E30] leading-snug">
                    {{ item.title }}
                  </h3>
                  <p class="text-xs sm:text-[13px] text-[#575A5D] leading-relaxed">
                    {{ item.description }}
                  </p>
                </div>
              </div>
            </section>

            <!-- 3. Применяемое оборудование и аппаратура -->
            <section class="space-y-4">
              <h2 class="text-xl sm:text-2xl font-bold text-[#2B2E30] tracking-[-0.02em]">
                Применяемое оборудование и аппаратура
              </h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  v-for="(equip, idx) in direction.equipment"
                  :key="idx"
                  class="bg-white border border-slate-200/80 rounded-md p-5 sm:p-6 flex flex-col justify-between gap-2"
                >
                  <div>
                    <h3 class="text-base font-bold text-[#2B2E30] leading-snug">
                      {{ equip.name }}
                    </h3>
                    <div class="text-xs font-semibold text-[#0093CB] mt-1">
                      {{ equip.type }}
                    </div>
                    <p class="text-xs sm:text-[13px] text-[#575A5D] leading-relaxed mt-2.5">
                      {{ equip.description }}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <!-- 4. Нормативно-техническая база и сертификаты -->
            <section class="bg-white border border-slate-200/80 rounded-md p-6 sm:p-8">
              <h2 class="text-xl sm:text-2xl font-bold text-[#2B2E30] tracking-[-0.02em] mb-4">
                Нормативно-техническая база и сертификаты
              </h2>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm text-[#2B2E30]">
                <li
                  v-for="(cert, idx) in direction.certifications"
                  :key="idx"
                  class="flex items-start gap-2.5"
                >
                  <svg class="w-4 h-4 text-[#0093CB] flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.3 7.7a1 1 0 0 0-1.4-1.4L10.8 12.4l-1.7-1.7a1 1 0 1 0-1.4 1.4l2.4 2.4a1 1 0 0 0 1.4 0l4.8-4.8z" />
                  </svg>
                  <span class="font-medium leading-snug">{{ cert }}</span>
                </li>
              </ul>
            </section>

            <!-- Кнопка возврата -->
            <div class="pt-2">
              <router-link
                :to="{ path: prodMode ? '/' : '/studio', hash: '#directions' }"
                class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0093CB] hover:text-[#007EAF] transition-colors"
              >
                <span>←</span>
                <span>Вернуться ко всем направлениям деятельности</span>
              </router-link>
            </div>
          </div>

          <!-- Правая колонка (top-32 гарантирует отсутствие нахлеста для любого хедера H1–H6) -->
          <aside class="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
            <!-- Карточка консультации -->
            <div class="bg-[#1B2228] text-white rounded-md p-6 space-y-4">
              <h3 class="text-base font-bold text-white">
                Консультация и подбор оборудования
              </h3>
              <p class="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                Специалисты компании «Радиома» подготовят технико-коммерческое предложение под ваш флот или береговой объект, рассчитают радиопокрытие и согласуют комплектацию с Регистром.
              </p>

              <div class="space-y-1.5 pt-1 text-xs">
                <a href="tel:+74957256006" class="block font-bold text-base text-white hover:text-[#7FD3F5] transition-colors">
                  +7 (495) 725-60-06
                </a>
                <a href="mailto:office@radioma.ru" class="block font-semibold text-[#7FD3F5] hover:text-white transition-colors">
                  office@radioma.ru
                </a>
              </div>

              <button
                type="button"
                class="w-full text-center bg-[#0093CB] hover:bg-[#007EAF] text-white text-xs sm:text-sm font-semibold py-3 px-4 rounded-sm transition-colors cursor-pointer"
                @click="isModalOpen = true"
              >
                Запросить коммерческое предложение
              </button>
            </div>
          </aside>
        </div>
      </div>
    </main>

    <StudioFooter :shop-enabled="!prodMode" :prod-mode="prodMode" />

    <FeedbackModal
      v-model="isModalOpen"
      title="Запрос коммерческого предложения"
      :subject="`Запрос по направлению: ${direction.shortTitle}`"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import StudioHeader from '../components/studio/StudioHeader.vue'
import StudioFooter from '../components/studio/StudioFooter.vue'
import FeedbackModal from '../components/FeedbackModal.vue'
import directionsData from '../data/directions.json'

const props = defineProps({
  prodMode: {
    type: Boolean,
    default: false
  }
})

const route = useRoute()
const baseUrl = import.meta.env.BASE_URL
const direction = computed(() => directionsData.find((d) => d.id === route.params.id) || directionsData[0])

const headerVariant = ref(4) // 1..6
const h3TopColor = ref('blue')

function nextHeader() {
  headerVariant.value = (headerVariant.value % 6) + 1
}

function prevHeader() {
  headerVariant.value = ((headerVariant.value - 2 + 6) % 6) + 1
}

const gallerySlides = computed(() => {
  if (direction.value.id === 'trunking') {
    return [
      { src: 'images/slide-pmr-lmr.jpg', caption: 'Системы подвижной радиосвязи PMR/LMR' },
      { src: 'images/slide-pmr-lmr-2.jpg', caption: 'Оборудование ведомственной и транкинговой радиосвязи' },
      { src: 'images/pome/dscf15.jpg', caption: 'Терминалы и инфраструктура систем подвижной радиосвязи' }
    ]
  }
  return direction.value.gallery || [{ src: direction.value.image, caption: direction.value.imageCaption }]
})
const currentSlide = ref(0)
const animEpoch = ref(0)
const isPaused = ref(false)
const isModalOpen = ref(false)

watch(() => route.params.id, () => {
  currentSlide.value = 0
  animEpoch.value++
})

const activeSlide = computed(() => gallerySlides.value[currentSlide.value] || gallerySlides.value[0])

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % gallerySlides.value.length
  animEpoch.value++
}

function prevSlide() {
  currentSlide.value = (currentSlide.value - 1 + gallerySlides.value.length) % gallerySlides.value.length
  animEpoch.value++
}

function setSlide(idx) {
  currentSlide.value = idx
  animEpoch.value++
}

let touchStartX = 0
let touchEndX = 0

function handleTouchStart(e) {
  touchStartX = e.touches[0].clientX
  touchEndX = touchStartX
}

function handleTouchMove(e) {
  touchEndX = e.touches[0].clientX
}

function handleTouchEnd() {
  const dx = touchEndX - touchStartX
  if (Math.abs(dx) > 40) {
    if (dx < 0) nextSlide()
    else prevSlide()
  }
}

onMounted(() => {
  gallerySlides.value.forEach((s) => {
    const img = new Image()
    img.src = `${baseUrl}${s.src}`
  })
})
</script>

<style scoped>
.prism-font-active,
.prism-font-active * {
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif !important;
  text-rendering: geometricprecision;
  -webkit-font-smoothing: antialiased;
}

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
