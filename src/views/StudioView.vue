<template>
  <div
    class="min-h-screen font-sans antialiased flex flex-col relative"
    :class="heroVariant >= 2 ? 'bg-white' : 'bg-[#07101C]'"
  >
    <!-- Выбранный вариант хедера -->
    <StudioHeader
      :variant="headerVariant"
      :h3-top-color="h3TopColor"
      :overlay-hero="headerVariant === 4 && heroVariant === 1"
    />

    <!-- Минималистичный переключатель вариантов для заказчика (бледные стрелочки) -->
    <div class="fixed right-2 sm:right-3 top-28 sm:top-[28%] z-20 flex flex-col items-end gap-1.5 select-none">
      <!-- Чекбоксы цвета верхнего яруса для десктопного H3 -->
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

      <div
        class="flex items-center gap-1 text-[11px] opacity-40 hover:opacity-100 transition-opacity duration-200 px-1.5 py-0.5 rounded bg-black/30 text-white/90"
        :title="`Вариант первого экрана: S${heroVariant}`"
      >
        <span class="text-[10px] tracking-tight opacity-80 mr-0.5">S{{ heroVariant }}</span>
        <button
          type="button"
          class="px-1 hover:text-[#7FD3F5] cursor-pointer leading-none"
          aria-label="Предыдущий вариант первого экрана"
          @click="prevHero"
        >
          ‹
        </button>
        <button
          type="button"
          class="px-1 hover:text-[#7FD3F5] cursor-pointer leading-none"
          aria-label="Следующий вариант первого экрана"
          @click="nextHero"
        >
          ›
        </button>
      </div>
    </div>

    <!-- Выбранный вариант Hero + блок Каталог -->
    <main class="flex-grow" :class="heroVariant >= 2 ? 'bg-white' : 'bg-[#07101C]'">
      <StudioHero
        :variant="heroVariant"
        :match-header-radius="headerVariant === 4 && heroVariant === 2"
        :header-variant="headerVariant"
      />
      <StudioCatalog />
      <StudioDirections />
      <StudioAbout />
      <StudioNews />
      <StudioContacts />
    </main>

    <StudioFooter />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import StudioHeader from '../components/studio/StudioHeader.vue'
import StudioHero from '../components/studio/StudioHero.vue'
import StudioCatalog from '../components/studio/StudioCatalog.vue'
import StudioDirections from '../components/studio/StudioDirections.vue'
import StudioAbout from '../components/studio/StudioAbout.vue'
import StudioNews from '../components/studio/StudioNews.vue'
import StudioContacts from '../components/studio/StudioContacts.vue'
import StudioFooter from '../components/studio/StudioFooter.vue'

const headerVariant = ref(1) // 1..5
const heroVariant = ref(1)   // 1..3 (1..2 на мобильных)
const h3TopColor = ref('blue')
const isDesktop = ref(typeof window !== 'undefined' ? window.innerWidth >= 768 : true)

const maxHeroVariants = computed(() => (isDesktop.value ? 3 : 2))

function handleResize() {
  if (typeof window === 'undefined') return
  isDesktop.value = window.innerWidth >= 768
  if (!isDesktop.value && heroVariant.value > 2) {
    heroVariant.value = 2
  }
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

function nextHeader() {
  headerVariant.value = (headerVariant.value % 5) + 1
}

function prevHeader() {
  headerVariant.value = ((headerVariant.value - 2 + 5) % 5) + 1
}

function nextHero() {
  const max = maxHeroVariants.value
  heroVariant.value = (heroVariant.value % max) + 1
}

function prevHero() {
  const max = maxHeroVariants.value
  heroVariant.value = ((heroVariant.value - 2 + max) % max) + 1
}
</script>
