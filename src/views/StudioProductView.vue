<template>
  <div class="min-h-screen antialiased flex flex-col relative bg-white text-[#171719] prism-font-active">
    <StudioHeader
      :variant="4"
      :overlay-hero="false"
      :hero-dark="false"
      :shop-enabled="shopEnabled"
    />

    <main class="flex-grow pb-16 pt-4 sm:pt-6">
      <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6 sm:space-y-8">
        <!-- Хлебные крошки -->
        <nav class="flex items-center gap-2 text-xs sm:text-sm text-[#6E6E6B] flex-wrap" aria-label="Хлебные крошки">
          <router-link to="/studio" class="hover:text-[#171719] transition-colors">Главная</router-link>
          <span>/</span>
          <router-link to="/studio/catalog" class="hover:text-[#171719] transition-colors">Каталог</router-link>
          <span>/</span>
          <router-link :to="{ path: '/studio/catalog', query: { category: product.category } }" class="hover:text-[#171719] transition-colors">
            {{ product.categoryLabel }}
          </router-link>
          <span>/</span>
          <span class="text-[#171719] font-medium">{{ product.name }}</span>
        </nav>

        <!-- Основная карточка товара: фото / слайдер слева без подложки, информация и заказ справа -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div class="lg:col-span-6 w-full space-y-3">
            <div
              class="relative bg-white aspect-[4/3] lg:aspect-square lg:max-h-[500px] w-full flex items-center justify-center p-4 sm:p-8 select-none touch-pan-y"
              @touchstart.passive="handleTouchStart"
              @touchmove.passive="handleTouchMove"
              @touchend="handleTouchEnd"
            >
              <img
                :src="`${baseUrl}${activeImage}`"
                :alt="`${product.name} — фото ${currentImageIdx + 1}`"
                class="w-full h-full object-contain mix-blend-multiply transition-opacity duration-200"
              />

              <!-- Кнопки перелистывания (только если фото несколько) -->
              <template v-if="productImages.length > 1">
                <button
                  type="button"
                  class="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-slate-200 hover:border-[#0093CB] text-[#2B2E30] hover:text-[#0093CB] shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Предыдущее фото"
                  @click="prevImage"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  class="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-slate-200 hover:border-[#0093CB] text-[#2B2E30] hover:text-[#0093CB] shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Следующее фото"
                  @click="nextImage"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <span class="absolute bottom-2 right-3 text-[11px] font-mono text-slate-400">
                  {{ currentImageIdx + 1 }} / {{ productImages.length }}
                </span>
              </template>
            </div>

            <!-- Миниатюры для быстрого переключения -->
            <div v-if="productImages.length > 1" class="flex items-center justify-center gap-2.5 flex-wrap">
              <button
                v-for="(imgSrc, idx) in productImages"
                :key="imgSrc"
                type="button"
                class="w-16 h-16 p-1.5 rounded-sm bg-white border transition-colors cursor-pointer flex items-center justify-center"
                :class="currentImageIdx === idx
                  ? 'border-[#0093CB] ring-1 ring-[#0093CB]/30'
                  : 'border-slate-200 hover:border-slate-300 opacity-75 hover:opacity-100'"
                :aria-label="`Показать фото ${idx + 1}`"
                @click="currentImageIdx = idx"
              >
                <img
                  :src="`${baseUrl}${imgSrc}`"
                  :alt="`${product.name} миниатюра ${idx + 1}`"
                  class="w-full h-full object-contain mix-blend-multiply"
                />
              </button>
            </div>
          </div>

          <div class="lg:col-span-6 space-y-6">
            <div>
              <div class="text-xs font-semibold uppercase tracking-wide text-[#777773]">
                {{ product.brand }} · {{ product.subcategory }}
              </div>
              <h1 class="text-3xl sm:text-4xl lg:text-[42px]/[1.1] font-bold text-[#171719] tracking-[-0.03em] mt-2">
                {{ product.name }}
              </h1>
              <div class="text-xs sm:text-sm font-mono text-[#7A7A76] mt-2">
                Арт. {{ product.sku }}
              </div>
            </div>

            <p class="text-sm sm:text-[15px] text-[#575A5D] leading-relaxed">
              {{ product.description }}
            </p>

            <!-- Ключевые характеристики -->
            <div class="grid grid-cols-2 gap-4 py-5 border-y border-slate-200">
              <div v-for="hl in product.highlights" :key="hl.label">
                <div class="text-xs text-[#777773]">{{ hl.label }}</div>
                <div class="text-sm sm:text-base font-bold text-[#171719] mt-0.5">{{ hl.value }}</div>
              </div>
            </div>

            <!-- Блок заказа / запроса цены -->
            <div class="space-y-4">
              <div class="flex items-baseline justify-between gap-4">
                <span class="text-2xl font-bold text-[#171719]">Цена по запросу</span>
                <span class="text-xs font-semibold text-[#575A5D]">Поставка со склада и под заказ</span>
              </div>

              <div class="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  class="flex-1 bg-[#0093CB] hover:bg-[#007EAF] text-white text-sm font-semibold py-3.5 px-6 rounded-sm transition-colors cursor-pointer"
                  @click="isModalOpen = true"
                >
                  Запросить цену и наличие
                </button>
                <a
                  href="tel:+74957256006"
                  class="inline-flex items-center justify-center border border-slate-300 hover:border-[#0093CB] text-[#171719] hover:text-[#0093CB] text-sm font-semibold py-3.5 px-6 rounded-sm transition-colors whitespace-nowrap"
                >
                  +7 (495) 725-6006
                </a>
              </div>
            </div>
          </div>
        </section>

        <!-- Описание и полная таблица технических характеристик -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-4 items-start">
          <div class="lg:col-span-5 bg-[#F1F2F4] rounded-md p-6 sm:p-7 space-y-4">
            <h2 class="text-xl sm:text-2xl font-bold text-[#171719] tracking-[-0.02em] flex items-center gap-2.5">
              <img
                :src="`${baseUrl}images/radioma-dot.png`"
                alt=""
                aria-hidden="true"
                class="w-[20px] h-[20px] sm:w-[24px] sm:h-[24px] object-contain flex-shrink-0"
              />
              <span>Описание и параметры</span>
            </h2>
            <div class="space-y-3 text-sm sm:text-[15px] text-[#3F4347] leading-relaxed">
              <p v-for="(p, idx) in product.details" :key="idx">{{ p }}</p>
            </div>
          </div>

          <div class="lg:col-span-7 space-y-4">
            <h2 class="text-xl sm:text-2xl font-bold text-[#171719] tracking-[-0.02em] flex items-center gap-2.5">
              <img
                :src="`${baseUrl}images/radioma-dot.png`"
                alt=""
                aria-hidden="true"
                class="w-[20px] h-[20px] sm:w-[24px] sm:h-[24px] object-contain flex-shrink-0"
              />
              <span>Технические характеристики</span>
            </h2>
            <dl class="divide-y divide-slate-200 border-y border-slate-200 text-xs sm:text-sm">
              <div
                v-for="row in product.specsTable"
                :key="row.label"
                class="py-3 grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4"
              >
                <dt class="text-[#575A5D]">{{ row.label }}</dt>
                <dd class="font-semibold text-[#171719]">{{ row.value }}</dd>
              </div>
            </dl>
          </div>
        </section>

        <!-- Блок скачивания брошюры и документации (в стиле apeksgnss.ru/product/apeks_ap10) -->
        <section
          v-if="product.documents && product.documents.length"
          class="bg-[#F8F9FA] rounded-md p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div class="space-y-1.5 max-w-2xl">
            <h2 class="text-xl sm:text-2xl font-bold text-[#171719] tracking-[-0.02em]">
              Узнайте больше о технических возможностях устройства
            </h2>
            <p class="text-xs sm:text-sm text-[#575A5D] leading-relaxed">
              Скачайте рекламный проспект производителя оборудования, техническое описание или руководство по эксплуатации для модели {{ product.name }}.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3 flex-shrink-0">
            <a
              v-for="doc in product.documents"
              :key="doc.url"
              :href="`${baseUrl}${doc.url}`"
              target="_blank"
              rel="noopener noreferrer"
              download
              class="inline-flex items-center gap-2.5 bg-[#0093CB] hover:bg-[#007EAF] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-sm transition-colors whitespace-nowrap"
            >
              <svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" />
              </svg>
              <span>{{ doc.label }}</span>
            </a>
          </div>
        </section>

        <!-- Возврат в каталог -->
        <div class="pt-2">
          <router-link
            to="/studio/catalog"
            class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0093CB] hover:text-[#007EAF] transition-colors"
          >
            <span>←</span>
            <span>Вернуться в каталог оборудования</span>
          </router-link>
        </div>
      </div>
    </main>

    <StudioFooter :shop-enabled="shopEnabled" />

    <FeedbackModal
      v-model="isModalOpen"
      title="Запрос стоимости и наличия"
      :subject="`Запрос по товару: ${product.name} (Арт. ${product.sku})`"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import StudioHeader from '../components/studio/StudioHeader.vue'
import StudioFooter from '../components/studio/StudioFooter.vue'
import FeedbackModal from '../components/FeedbackModal.vue'
import { studioCatalogProducts } from '../data/studioCatalog.js'
import { useStudioTheme } from '../composables/useStudioTheme.js'

const route = useRoute()
const baseUrl = import.meta.env.BASE_URL
const { shopEnabled } = useStudioTheme()
const isModalOpen = ref(false)
const currentImageIdx = ref(0)

const product = computed(() => {
  return studioCatalogProducts.find((p) => p.id === route.params.id) || studioCatalogProducts[0]
})

const productImages = computed(() => {
  if (Array.isArray(product.value.images) && product.value.images.length) {
    return product.value.images
  }
  return [product.value.image]
})

const activeImage = computed(() => productImages.value[currentImageIdx.value] || product.value.image)

watch(() => route.params.id, () => {
  currentImageIdx.value = 0
})

function nextImage() {
  currentImageIdx.value = (currentImageIdx.value + 1) % productImages.value.length
}

function prevImage() {
  currentImageIdx.value = (currentImageIdx.value - 1 + productImages.value.length) % productImages.value.length
}

let touchStartX = 0
let touchEndX = 0

function handleTouchStart(e) {
  if (!e.touches || !e.touches.length) return
  touchStartX = e.touches[0].clientX
  touchEndX = touchStartX
}

function handleTouchMove(e) {
  if (!e.touches || !e.touches.length) return
  touchEndX = e.touches[0].clientX
}

function handleTouchEnd() {
  if (productImages.value.length <= 1) return
  const dx = touchEndX - touchStartX
  if (Math.abs(dx) > 40) {
    if (dx < 0) nextImage()
    else prevImage()
  }
}
</script>

<style scoped>
.prism-font-active,
.prism-font-active * {
  text-rendering: geometricprecision;
  -webkit-font-smoothing: antialiased;
}
</style>
