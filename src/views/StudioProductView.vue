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
        <button type="button" class="px-1 hover:text-[#7FD3F5] cursor-pointer leading-none" aria-label="Предыдущий вариант хедера" @click="prevHeader">‹</button>
        <button type="button" class="px-1 hover:text-[#7FD3F5] cursor-pointer leading-none" aria-label="Следующий вариант хедера" @click="nextHeader">›</button>
      </div>
    </div>

    <main class="flex-grow pb-16" :class="headerVariant === 6 ? 'pt-20 sm:pt-24' : 'pt-4 sm:pt-6'">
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

        <!-- Основная карточка товара: фото слева без подложки, информация и заказ справа -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div class="lg:col-span-6 bg-white aspect-[4/3] lg:aspect-square lg:max-h-[500px] w-full flex items-center justify-center p-4 sm:p-8">
            <img
              :src="`${baseUrl}${product.image}`"
              :alt="product.name"
              class="w-full h-full object-contain mix-blend-multiply"
            />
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
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-4">
          <div class="lg:col-span-5 space-y-4">
            <h2 class="text-xl sm:text-2xl font-bold text-[#171719] tracking-[-0.02em]">
              Описание и особенности
            </h2>
            <div class="space-y-3 text-sm sm:text-[15px] text-[#575A5D] leading-relaxed">
              <p v-for="(p, idx) in product.details" :key="idx">{{ p }}</p>
            </div>
          </div>

          <div class="lg:col-span-7 space-y-4">
            <h2 class="text-xl sm:text-2xl font-bold text-[#171719] tracking-[-0.02em]">
              Технические характеристики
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

    <StudioFooter />

    <FeedbackModal
      v-model="isModalOpen"
      title="Запрос стоимости и наличия"
      :subject="`Запрос по товару: ${product.name} (Арт. ${product.sku})`"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import StudioHeader from '../components/studio/StudioHeader.vue'
import StudioFooter from '../components/studio/StudioFooter.vue'
import FeedbackModal from '../components/FeedbackModal.vue'
import { studioCatalogProducts } from '../data/studioCatalog.js'

const route = useRoute()
const baseUrl = import.meta.env.BASE_URL
const headerVariant = ref(4)
const h3TopColor = ref('blue')
const isModalOpen = ref(false)

const product = computed(() => {
  return studioCatalogProducts.find((p) => p.id === route.params.id) || studioCatalogProducts[0]
})

function nextHeader() {
  headerVariant.value = (headerVariant.value % 6) + 1
}

function prevHeader() {
  headerVariant.value = ((headerVariant.value - 2 + 6) % 6) + 1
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
