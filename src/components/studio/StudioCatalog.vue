<template>
  <section id="catalog" class="w-full py-12 sm:py-16 transition-colors duration-200" :style="{ backgroundColor: sectionBgColor }">
    <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
      <div class="flex items-center justify-between gap-4 mb-6 sm:mb-7">
        <h2 class="futura-heading text-2xl sm:text-[30px] font-bold tracking-[-0.015em] transition-colors flex items-center gap-2.5 sm:gap-3" :class="isDark ? 'text-white' : 'text-[#2B2E30]'">
          <img :src="`${baseUrl}images/radioma-dot.png`" alt="" aria-hidden="true" class="w-[18px] h-[18px] sm:w-[24px] sm:h-[24px] lg:w-[30px] lg:h-[30px] object-contain flex-shrink-0" />
          <span>Каталог оборудования</span>
        </h2>
        <router-link
          v-if="variant === 1"
          to="/studio/catalog"
          class="bg-[#0093CB] hover:bg-[#007EAF] text-white text-xs font-semibold px-4 py-2 rounded-sm transition-colors whitespace-nowrap"
        >
          Смотреть все
        </router-link>
        <router-link
          v-else
          to="/studio/catalog"
          class="group inline-flex items-center gap-3 border-b pb-1 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
          :class="isDark ? 'border-white text-white' : 'border-[#171719] text-[#171719]'"
        >
          <span>Смотреть все товары</span>
          <svg class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 17L17 7M7 7h10v10" />
          </svg>
        </router-link>
      </div>

      <!-- Вариант C1: Ровная полка товарных категорий (студийные фото 600x600 на белом фоне) -->
      <div v-if="variant === 1" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <router-link
          v-for="cat in productCategories"
          :key="cat.id"
          :to="`/studio/catalog?category=${cat.id}`"
          class="group bg-white border border-slate-200/80 hover:border-[#0093CB] rounded-md p-3.5 sm:px-2.5 sm:py-4 flex flex-col items-center text-center transition-colors duration-150"
        >
          <div class="w-full aspect-square bg-white flex items-center justify-center overflow-hidden mb-3">
            <img
              :src="`${baseUrl}${cat.image}`"
              :alt="cat.title"
              class="w-full h-full object-contain mix-blend-multiply"
              loading="lazy"
            />
          </div>
          <h3 class="text-[11px] xl:text-[12px] font-bold text-[#2B2E30] group-hover:text-[#0093CB] leading-snug whitespace-nowrap transition-colors">
            {{ cat.title }}
          </h3>
        </router-link>
      </div>

      <!-- Вариант C2: В стиле prism.top (сетка 3x2, 16:9, темный градиент, круглая стрелка) -->
      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        <div
          v-for="cat in productCategories"
          :key="`prism-${cat.id}`"
          class="group relative aspect-[16/9] bg-[#232326] overflow-hidden cursor-default select-none"
        >
          <img
            :src="`${baseUrl}${cat.prismImage}`"
            :alt="cat.title"
            class="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.035] group-hover:brightness-[0.93]"
            loading="lazy"
          />
          <div
            class="absolute inset-0 transition-opacity duration-300"
            style="background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.08) 38%, rgba(0,0,0,0.45) 74%, rgba(0,0,0,0.75) 100%);"
          ></div>
          <div class="absolute inset-0 flex items-end justify-between gap-3 p-4 sm:p-5">
            <h3 class="text-base sm:text-lg lg:text-xl font-semibold text-white tracking-[-0.03em] leading-[1.15] truncate">
              {{ cat.title }}
            </h3>
            <span class="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/60 text-white flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:bg-white group-hover:text-[#111111] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 17L17 7M7 7h10v10" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  variant: {
    type: Number,
    default: 1 // 1 = Белые карточки, 2 = В стиле Prism
  },
  sectionBgColor: {
    type: String,
    default: '#F1F3F5'
  },
  isDark: {
    type: Boolean,
    default: false
  }
})

const baseUrl = import.meta.env.BASE_URL

const productCategories = [
  {
    id: 'radios',
    title: 'Радиостанции',
    titleEn: 'Radio Stations',
    image: 'images/catalog/cat-radio.jpg',
    prismImage: 'images/catalog/c2-radio.jpg',
    to: '/redesign/directions/marine-radio'
  },
  {
    id: 'ais-suds',
    title: 'Оборудование СУДС и АИС',
    titleEn: 'VTS & AIS Equipment',
    image: 'images/catalog/triton-92l.png',
    prismImage: 'images/catalog/c2-ais.jpg',
    to: '/studio/catalog?category=ais-suds'
  },
  {
    id: 'power-supplies',
    title: 'Источники питания',
    titleEn: 'Power Supplies',
    image: 'images/catalog/cat-power.jpg',
    prismImage: 'images/catalog/c2-power.jpg',
    to: '/redesign/directions/gmssb'
  },
  {
    id: 'antennas',
    title: 'Антенны',
    titleEn: 'Antennas',
    image: 'images/catalog/cat-antennas.jpg',
    prismImage: 'images/catalog/c2-antennas.jpg',
    to: '/redesign/directions/antennas'
  },
  {
    id: 'mounts',
    title: 'Антенные крепления',
    titleEn: 'Antenna Mounts',
    image: 'images/catalog/cat-mounts.jpg',
    prismImage: 'images/catalog/prism-mounts.jpg',
    to: '/redesign/directions/antennas'
  },
  {
    id: 'rf-cable',
    title: 'ВЧ кабель и разъемы',
    titleEn: 'RF Cable & Connectors',
    image: 'images/catalog/cat-cable.jpg',
    prismImage: 'images/pome/dscf05.jpg',
    to: '/redesign/directions/antennas'
  }
]
</script>
