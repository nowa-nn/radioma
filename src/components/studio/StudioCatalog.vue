<template>
  <section id="catalog" class="w-full bg-white py-12 sm:py-16">
    <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
      <div class="flex items-center justify-between gap-4 mb-6 sm:mb-7">
        <h2 class="text-2xl sm:text-[26px] font-bold text-[#2B2E30] tracking-tight">
          Каталог оборудования
        </h2>
        <span
          class="bg-[#0093CB] text-white text-xs font-semibold px-4 py-2 rounded-sm whitespace-nowrap cursor-default select-none"
        >
          Смотреть все
        </span>
      </div>

      <!-- Ровная полка товарных категорий: чистые студийные фото 600x600 на белом фоне -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div
          v-for="cat in productCategories"
          :key="cat.id"
          class="group bg-white border border-slate-200/80 hover:border-[#0093CB] rounded-md p-4 flex flex-col items-center text-center transition-colors duration-150 cursor-default"
        >
          <div class="w-full aspect-square bg-white flex items-center justify-center overflow-hidden mb-3">
            <img
              :src="`${baseUrl}${cat.image}`"
              :alt="cat.title"
              class="w-full h-full object-contain mix-blend-multiply"
              loading="lazy"
            />
          </div>
          <h3 class="text-xs sm:text-[13px] font-bold text-[#2B2E30] group-hover:text-[#0093CB] leading-snug transition-colors">
            {{ cat.title }}
          </h3>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const baseUrl = import.meta.env.BASE_URL

const productCategories = [
  {
    id: 'antennas',
    title: 'Антенны',
    image: 'images/catalog/cat-antennas.jpg',
    to: '/redesign/directions/antennas'
  },
  {
    id: 'mounts',
    title: 'Антенные крепления',
    image: 'images/catalog/cat-mounts.jpg',
    to: '/redesign/directions/antennas'
  },
  {
    id: 'rf-cable',
    title: 'ВЧ кабель',
    image: 'images/catalog/cat-cable.jpg',
    to: '/redesign/directions/antennas'
  },
  {
    id: 'power-supplies',
    title: 'Источники питания',
    image: 'images/catalog/cat-power.jpg',
    to: '/redesign/directions/gmssb'
  },
  {
    id: 'ais-suds',
    title: 'Оборудование АИС и СУДС',
    image: 'images/catalog/cat-ais.jpg',
    to: '/redesign/directions/suds-ais'
  },
  {
    id: 'radios',
    title: 'Радиостанции',
    image: 'images/catalog/cat-radio.jpg',
    to: '/redesign/directions/marine-radio'
  }
]
</script>
