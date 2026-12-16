<template>
  <div class="min-h-screen antialiased flex flex-col relative bg-white text-[#171719] prism-font-active">
    <!-- Хедер /studio (переключаемый H1–H6) -->
    <StudioHeader
      :variant="headerVariant"
      :h3-top-color="h3TopColor"
      :overlay-hero="false"
      :hero-dark="false"
    />

    <!-- Блеклый переключатель вариантов хедера -->
    <div class="fixed right-2 sm:right-3 top-32 sm:top-[28%] z-20 flex flex-col items-end gap-1.5 select-none">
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
    </div>

    <main class="flex-grow pb-16" :class="headerVariant === 6 ? 'pt-24 sm:pt-28' : 'pt-8 sm:pt-12'">
      <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <!-- Хлебные крошки как на prism.top/catalog -->
        <nav class="flex items-center gap-2 text-xs sm:text-sm text-[#6E6E6B] mb-6" aria-label="Хлебные крошки">
          <router-link to="/studio" class="inline-flex items-center gap-1.5 hover:text-[#171719] transition-colors">
            <span>←</span>
            <span>Главная</span>
          </router-link>
          <span>/</span>
          <span class="text-[#171719] font-medium">Каталог</span>
        </nav>

        <!-- Заголовок раздела -->
        <div class="pb-5 sm:pb-6">
          <h1 class="text-3xl sm:text-4xl lg:text-[44px]/[1.1] font-bold text-[#2B2E30] tracking-[-0.03em]">
            Каталог оборудования
          </h1>
        </div>

        <!-- Панель поиска, счетчика и сортировки -->
        <div class="pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="relative flex-1 max-w-md flex items-center bg-[#F8F9FA] border border-slate-200 hover:border-slate-300 focus-within:bg-white focus-within:border-[#0093CB] rounded-sm h-10 px-3.5 transition-colors">
            <input
              v-model.trim="searchQuery"
              type="search"
              placeholder="Поиск по названию, модели или характеристикам"
              class="w-full bg-transparent text-xs sm:text-sm text-[#2B2E30] placeholder:text-slate-400 focus:outline-none pr-7"
            />
            <svg class="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
            </svg>
          </div>

          <div class="flex items-center justify-between md:justify-end gap-4 text-xs sm:text-sm">
            <button
              type="button"
              class="lg:hidden inline-flex items-center gap-2 h-10 px-3.5 bg-[#F8F9FA] border border-slate-200 rounded-sm text-[#2B2E30] font-semibold cursor-pointer"
              @click="mobileFiltersOpen = true"
            >
              <span>Фильтры</span>
              <span v-if="activeFilterCount > 0" class="text-[#0093CB]">({{ activeFilterCount }})</span>
            </button>

            <span class="text-[#575A5D]">Найдено: <strong class="text-[#2B2E30] font-semibold">{{ filteredProducts.length }}</strong></span>

            <div class="relative inline-flex items-center">
              <select
                v-model="sortBy"
                aria-label="Сортировка"
                class="appearance-none h-10 bg-[#F8F9FA] border border-slate-200 hover:border-slate-300 focus:bg-white focus:border-[#0093CB] text-[#2B2E30] text-xs sm:text-sm font-medium pl-3.5 pr-9 rounded-sm focus:outline-none transition-colors cursor-pointer"
              >
                <option value="default">По умолчанию</option>
                <option value="name">По названию (А–Я)</option>
                <option value="brand">По бренду</option>
              </select>
              <svg class="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Двухколоночная сетка: фильтры слева + сетка товаров справа -->
        <div class="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-6 lg:gap-8 pt-2 items-start">
          <!-- Левая панель фильтров (Десктоп, без лишних разделителей) -->
          <aside class="hidden lg:block lg:sticky lg:top-32 bg-[#F8F9FA] rounded-md p-5 space-y-5">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="text-sm font-bold text-[#2B2E30]">Фильтры</span>
                <span
                  v-if="activeFilterCount > 0"
                  class="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#0093CB] text-white text-[11px] font-semibold"
                >
                  {{ activeFilterCount }}
                </span>
              </div>
              <button
                v-if="activeFilterCount > 0 || searchQuery"
                type="button"
                class="text-xs font-medium text-[#0093CB] hover:text-[#007EAF] transition-colors cursor-pointer"
                @click="resetFilters"
              >
                Сбросить
              </button>
            </div>

            <!-- Раздел продукции -->
            <details open class="group">
              <summary class="flex items-center justify-between text-xs font-bold text-[#2B2E30] cursor-pointer list-none">
                <span>Раздел продукции</span>
                <svg class="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div class="mt-2.5 space-y-2 text-xs sm:text-[13px]">
                <label
                  v-for="cat in categoryOptions"
                  :key="cat.value"
                  class="grid grid-cols-[16px_1fr_auto] items-center gap-2.5 cursor-pointer text-[#575A5D] hover:text-[#2B2E30]"
                >
                  <input v-model="selectedCategories" :value="cat.value" type="checkbox" class="w-4 h-4 accent-[#0093CB] cursor-pointer" />
                  <span>{{ cat.label }}</span>
                  <span class="text-slate-400">{{ cat.count }}</span>
                </label>
              </div>
            </details>

            <!-- Тип / Подкатегория -->
            <details open class="group">
              <summary class="flex items-center justify-between text-xs font-bold text-[#2B2E30] cursor-pointer list-none">
                <span>Тип оборудования</span>
                <svg class="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div class="mt-2.5 space-y-2 text-xs sm:text-[13px]">
                <label
                  v-for="sub in subcategoryOptions"
                  :key="sub.value"
                  class="grid grid-cols-[16px_1fr_auto] items-center gap-2.5 cursor-pointer text-[#575A5D] hover:text-[#2B2E30]"
                >
                  <input v-model="selectedSubcategories" :value="sub.value" type="checkbox" class="w-4 h-4 accent-[#0093CB] cursor-pointer" />
                  <span>{{ sub.label }}</span>
                  <span class="text-slate-400">{{ sub.count }}</span>
                </label>
              </div>
            </details>

            <!-- Бренд -->
            <details open class="group">
              <summary class="flex items-center justify-between text-xs font-bold text-[#2B2E30] cursor-pointer list-none">
                <span>Бренд</span>
                <svg class="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div class="mt-2.5 space-y-2 text-xs sm:text-[13px]">
                <label
                  v-for="b in brandOptions"
                  :key="b.value"
                  class="grid grid-cols-[16px_1fr_auto] items-center gap-2.5 cursor-pointer text-[#575A5D] hover:text-[#2B2E30]"
                >
                  <input v-model="selectedBrands" :value="b.value" type="checkbox" class="w-4 h-4 accent-[#0093CB] cursor-pointer" />
                  <span>{{ b.label }}</span>
                  <span class="text-slate-400">{{ b.count }}</span>
                </label>
              </div>
            </details>
          </aside>

          <!-- Сетка товаров (3 колонки на десктопе, 2 на мобайле) -->
          <div>
            <div v-if="filteredProducts.length" class="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
              <article
                v-for="product in filteredProducts"
                :key="product.id"
                class="group bg-white border border-slate-200/80 hover:border-[#0093CB] rounded-md p-4 sm:p-5 flex flex-col transition-colors duration-150"
              >
                <!-- Квадратный контейнер фото -->
                <router-link
                  :to="`/studio/catalog/${product.id}`"
                  class="aspect-square bg-white overflow-hidden flex items-center justify-center p-3 sm:p-5"
                >
                  <img
                    :src="`${baseUrl}${product.image}`"
                    :alt="product.name"
                    class="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </router-link>

                <!-- Описание товара -->
                <div class="pt-3 flex flex-col flex-1 justify-between gap-3">
                  <div>
                    <div class="text-[11px] font-medium text-[#575A5D]">
                      {{ product.brand }} · {{ product.subcategory }}
                    </div>
                    <h2 class="text-sm sm:text-base font-bold text-[#2B2E30] tracking-[-0.015em] leading-snug mt-1">
                      <router-link
                        :to="`/studio/catalog/${product.id}`"
                        class="hover:text-[#0093CB] transition-colors"
                      >
                        {{ product.name }}
                      </router-link>
                    </h2>
                    <p class="text-xs text-[#575A5D] leading-relaxed mt-1.5">
                      {{ product.specs }}
                    </p>
                  </div>

                  <div class="pt-1 flex items-center justify-between gap-2">
                    <span class="text-[11px] text-slate-400 font-mono">Арт. {{ product.sku }}</span>
                    <button
                      type="button"
                      class="text-xs font-semibold text-[#0093CB] hover:text-[#007EAF] transition-colors cursor-pointer"
                      @click="openProductRequest(product)"
                    >
                      Запросить цену
                    </button>
                  </div>
                </div>
              </article>
            </div>

            <div v-else class="bg-white border border-slate-200/80 rounded-md p-10 text-center space-y-3">
              <div class="text-base font-bold text-[#171719]">По выбранным фильтрам товаров не найдено</div>
              <button
                type="button"
                class="text-xs sm:text-sm font-semibold text-[#0093CB] hover:underline cursor-pointer"
                @click="resetFilters"
              >
                Сбросить все фильтры
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Мобильный drawer фильтров -->
    <div v-if="mobileFiltersOpen" class="fixed inset-0 z-50 lg:hidden bg-[#F1F3F5] flex flex-col">
      <div class="flex items-center justify-between px-5 py-4 border-b border-[#171719]/15 bg-white">
        <span class="text-base font-bold text-[#171719]">Фильтры</span>
        <button type="button" class="text-sm text-[#6E6E6B] hover:text-[#171719] cursor-pointer" @click="mobileFiltersOpen = false">
          Закрыть ✕
        </button>
      </div>
      <div class="flex-1 overflow-y-auto px-5 py-4 space-y-5">
        <div>
          <div class="text-sm font-bold text-[#171719] mb-2.5">Раздел продукции</div>
          <div class="space-y-2.5 text-sm">
            <label v-for="cat in categoryOptions" :key="cat.value" class="flex items-center justify-between gap-2">
              <span class="flex items-center gap-2.5">
                <input v-model="selectedCategories" :value="cat.value" type="checkbox" class="w-4 h-4 accent-[#171719]" />
                <span>{{ cat.label }}</span>
              </span>
              <span class="text-[#8E8E89]">{{ cat.count }}</span>
            </label>
          </div>
        </div>
        <div>
          <div class="text-sm font-bold text-[#171719] mb-2.5">Тип оборудования</div>
          <div class="space-y-2.5 text-sm">
            <label v-for="sub in subcategoryOptions" :key="sub.value" class="flex items-center justify-between gap-2">
              <span class="flex items-center gap-2.5">
                <input v-model="selectedSubcategories" :value="sub.value" type="checkbox" class="w-4 h-4 accent-[#171719]" />
                <span>{{ sub.label }}</span>
              </span>
              <span class="text-[#8E8E89]">{{ sub.count }}</span>
            </label>
          </div>
        </div>
        <div>
          <div class="text-sm font-bold text-[#171719] mb-2.5">Бренд</div>
          <div class="space-y-2.5 text-sm">
            <label v-for="b in brandOptions" :key="b.value" class="flex items-center justify-between gap-2">
              <span class="flex items-center gap-2.5">
                <input v-model="selectedBrands" :value="b.value" type="checkbox" class="w-4 h-4 accent-[#171719]" />
                <span>{{ b.label }}</span>
              </span>
              <span class="text-[#8E8E89]">{{ b.count }}</span>
            </label>
          </div>
        </div>
      </div>
      <div class="p-4 border-t border-[#171719]/15 bg-white flex items-center gap-3">
        <button
          type="button"
          class="flex-1 py-3 border border-slate-300 text-xs font-semibold text-[#171719] rounded-sm cursor-pointer"
          @click="resetFilters"
        >
          Сбросить
        </button>
        <button
          type="button"
          class="flex-1 py-3 bg-[#171719] text-white text-xs font-semibold rounded-sm cursor-pointer"
          @click="mobileFiltersOpen = false"
        >
          Показать ({{ filteredProducts.length }})
        </button>
      </div>
    </div>

    <StudioFooter />

    <FeedbackModal
      v-model="isModalOpen"
      title="Запрос стоимости и наличия"
      :subject="modalSubject"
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

const route = useRoute()
const baseUrl = import.meta.env.BASE_URL

const headerVariant = ref(4)
const h3TopColor = ref('blue')
const searchQuery = ref('')
const sortBy = ref('default')
const selectedCategories = ref([])
const selectedSubcategories = ref([])
const selectedBrands = ref([])
const mobileFiltersOpen = ref(false)
const isModalOpen = ref(false)
const modalSubject = ref('Запрос по каталогу оборудования')

function syncFromQuery() {
  const cat = route.query.category
  if (cat && ['antennas', 'mounts'].includes(String(cat))) {
    selectedCategories.value = [String(cat)]
  }
}

syncFromQuery()
watch(() => route.query.category, syncFromQuery)

function nextHeader() {
  headerVariant.value = (headerVariant.value % 6) + 1
}

function prevHeader() {
  headerVariant.value = ((headerVariant.value - 2 + 6) % 6) + 1
}

const categoryOptions = computed(() => [
  { value: 'antennas', label: 'Антенны', count: studioCatalogProducts.filter((p) => p.category === 'antennas').length },
  { value: 'mounts', label: 'Антенные крепления', count: studioCatalogProducts.filter((p) => p.category === 'mounts').length }
])

const subcategoryOptions = computed(() => {
  const order = ['Базовые VHF', 'Базовые UHF', 'Автомобильные', 'Антенные крепления']
  return order.map((label) => ({
    value: label,
    label,
    count: studioCatalogProducts.filter((p) => p.subcategory === label).length
  }))
})

const brandOptions = computed(() => {
  const brands = ['ANLI', 'Diamond']
  return brands.map((label) => ({
    value: label,
    label,
    count: studioCatalogProducts.filter((p) => p.brand === label).length
  }))
})

const activeFilterCount = computed(() => {
  return selectedCategories.value.length + selectedSubcategories.value.length + selectedBrands.value.length
})

const filteredProducts = computed(() => {
  const q = searchQuery.value.toLowerCase()
  let list = studioCatalogProducts.filter((p) => {
    if (selectedCategories.value.length && !selectedCategories.value.includes(p.category)) return false
    if (selectedSubcategories.value.length && !selectedSubcategories.value.includes(p.subcategory)) return false
    if (selectedBrands.value.length && !selectedBrands.value.includes(p.brand)) return false
    if (q) {
      const hay = `${p.name} ${p.sku} ${p.brand} ${p.subcategory} ${p.specs} ${p.description}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })

  if (sortBy.value === 'name') {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'ru'))
  } else if (sortBy.value === 'brand') {
    list = [...list].sort((a, b) => a.brand.localeCompare(b.brand, 'ru') || a.name.localeCompare(b.name, 'ru'))
  }
  return list
})

function resetFilters() {
  selectedCategories.value = []
  selectedSubcategories.value = []
  selectedBrands.value = []
  searchQuery.value = ''
}

function openProductRequest(product) {
  modalSubject.value = `Запрос стоимости: ${product.name} (${product.subcategory})`
  isModalOpen.value = true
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
