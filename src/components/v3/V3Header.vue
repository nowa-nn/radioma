<template>
  <header class="w-full sticky top-0 z-40 text-[#2B2E30]" :class="variant === 6 ? 'bg-transparent' : 'bg-white'">
    <!-- ========================================================= -->
    <!-- ВАРИАНТ H6: В стиле Prism (прозрачный сверху -> матовый на скролле) -->
    <!-- ========================================================= -->
    <template v-if="variant === 6">
      <div
        class="fixed top-0 left-0 w-full z-40 transition-all duration-300"
        :class="h6Solid
          ? 'bg-[#f0f0edf5] text-[#171719] shadow-[0_10px_32px_rgba(20,20,22,0.07)] h-16 sm:h-[70px]'
          : 'bg-transparent text-white h-16 sm:h-[82px]'"
      >
        <div
          v-if="!h6Solid"
          class="absolute inset-x-0 top-0 h-[150%] pointer-events-none"
          style="background: linear-gradient(rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 100%);"
        ></div>
        <div class="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-full grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
          <router-link to="/v3" class="justify-self-start flex items-center h-8 sm:h-9 w-auto" aria-label="РАДИОМА">
            <img
              :src="`${baseUrl}${h6Solid ? 'logo-photoroom.png' : 'logo-photoroom-white.png'}`"
              alt="РАДИОМА"
              class="h-full w-auto object-contain select-none"
            />
          </router-link>

          <nav class="hidden md:flex items-center justify-self-center gap-6 lg:gap-8 text-[14px] font-semibold">
            <a href="#catalog" class="hover:opacity-75 transition-opacity">Каталог</a>
            <a href="#directions" class="hover:opacity-75 transition-opacity">Направления</a>
            <a href="#about" class="hover:opacity-75 transition-opacity">О компании</a>
            <a href="#news" class="hover:opacity-75 transition-opacity">Новости</a>
            <a href="#contacts" class="hover:opacity-75 transition-opacity">Контакты</a>
          </nav>

          <div class="justify-self-end flex items-center gap-2">
            <button
              type="button"
              class="w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer"
              :class="h6Solid ? 'hover:bg-black/5 text-[#171719]' : 'hover:bg-white/15 text-white'"
              aria-label="Поиск"
              @click="isSearchOpen = !isSearchOpen"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
              </svg>
            </button>
            <button
              type="button"
              class="w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer"
              :class="h6Solid ? 'hover:bg-black/5 text-[#171719]' : 'hover:bg-white/15 text-white'"
              aria-label="Корзина"
              @click="isCartOpen = !isCartOpen"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
            <button
              type="button"
              class="md:hidden w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer"
              :class="h6Solid ? 'hover:bg-black/5 text-[#171719]' : 'hover:bg-white/15 text-white'"
              aria-label="Меню"
              @click="isMobileMenuOpen = !isMobileMenuOpen"
            >
              <svg v-if="isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
              <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </template>

    <!-- ========================================================= -->
    <!-- ВАРИАНТ H4: Плавающий со скругленными углами (нахлестом поверх Hero) -->
    <!-- ========================================================= -->
    <template v-else>
      <div class="bg-white md:bg-transparent md:fixed md:top-0 md:left-0 md:w-full md:z-40">
        <div class="max-w-[1360px] mx-auto px-0 md:px-6 lg:px-10">
          <div class="bg-white md:rounded-b-[20px] md:shadow-[0_3px_6px_rgba(0,0,0,0.16)] border-b md:border-b-0 border-slate-200 px-4 sm:px-7">
            <!-- Верхний ярус (Десктоп) -->
            <div class="hidden md:flex items-center justify-between h-[66px] gap-6">
              <router-link to="/v3" class="flex items-center h-9 w-auto flex-shrink-0" aria-label="РАДИОМА">
                <img :src="`${baseUrl}logo-photoroom.png`" alt="РАДИОМА" class="h-full w-auto object-contain select-none" />
              </router-link>

              <!-- Голубая кнопка Каталог в слиянии со строкой поиска -->
              <div class="flex-1 max-w-xl flex items-center gap-0 relative">
                <button
                  type="button"
                  class="inline-flex items-center gap-2 px-3.5 h-9 bg-[#0093CB] hover:bg-[#007EAF] text-white text-[13px] font-medium rounded-l-[8px] transition-colors cursor-default flex-shrink-0"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                  <span>Каталог</span>
                </button>
                <div class="relative flex-1">
                  <input
                    v-model="searchQuery"
                    type="search"
                    placeholder="Поиск"
                    class="w-full h-9 pl-3.5 pr-9 text-[13px] bg-white border border-l-0 border-slate-200 rounded-r-[8px] focus:border-[#0093CB] outline-none text-slate-800 placeholder:text-slate-400"
                    @focus="isSearchOpen = true"
                    @blur="closeSearchDelayed"
                  />
                  <svg class="w-4 h-4 text-[#2B2E30] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                  </svg>
                </div>
              </div>

              <!-- Утилиты: Компания, Корзина -->
              <div class="flex items-center gap-5 text-[11px] font-medium text-[#2B2E30] flex-shrink-0">
                <a href="#about" class="flex flex-col items-center gap-0.5 hover:text-[#0093CB] transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>Компания</span>
                </a>
                <button
                  type="button"
                  class="flex flex-col items-center gap-0.5 hover:text-[#0093CB] transition-colors cursor-pointer"
                  @click="isCartOpen = !isCartOpen"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span>Корзина</span>
                </button>
              </div>
            </div>

            <!-- Нижний ярус (Десктоп) -->
            <div class="hidden md:flex items-center justify-between h-9 pb-2 text-[13px] font-medium text-[#2B2E30]">
              <nav class="flex items-center gap-6">
                <a href="#directions" class="hover:text-[#0093CB] transition-colors">Направления</a>
                <a href="#services" class="hover:text-[#0093CB] transition-colors">Сервис и ремонт</a>
                <a href="#news" class="hover:text-[#0093CB] transition-colors">Новости</a>
                <a href="#contacts" class="hover:text-[#0093CB] transition-colors">Контакты</a>
              </nav>
              <a :href="`tel:${phoneRaw}`" class="inline-flex items-center gap-1.5 font-bold text-[#2B2E30] hover:text-[#0093CB] transition-colors">
                <svg class="w-3.5 h-3.5 text-[#0093CB]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                </svg>
                <span>{{ phone }}</span>
              </a>
            </div>

            <!-- Мобильная панель -->
            <div class="flex md:hidden items-center justify-between h-16">
              <router-link to="/v3" class="flex-shrink-0 flex items-center h-9 w-auto" aria-label="РАДИОМА">
                <img :src="`${baseUrl}logo-photoroom.png`" alt="РАДИОМА" class="h-full w-auto object-contain select-none" />
              </router-link>
              <div class="flex items-center gap-3">
                <a :href="`tel:${phoneRaw}`" class="p-1 text-[#2B2E30] hover:text-[#0093CB]" aria-label="Позвонить">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </a>
                <button type="button" class="p-1 text-[#2B2E30] hover:text-[#0093CB] cursor-pointer" aria-label="Корзина" @click="isCartOpen = !isCartOpen">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </button>
                <button type="button" class="p-1.5 text-[#2B2E30] hover:text-[#0093CB] cursor-pointer" aria-label="Меню навигации" @click="isMobileMenuOpen = !isMobileMenuOpen">
                  <svg v-if="isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Мобильное бургер-меню нахлёстом -->
    <div
      v-if="isMobileMenuOpen"
      class="fixed left-0 right-0 top-16 z-50 md:hidden bg-white border-t border-slate-200 text-[#2B2E30] shadow-xl px-5 py-4 space-y-4"
    >
      <nav class="flex flex-col divide-y divide-slate-100">
        <a href="#catalog" class="py-2.5 text-base font-semibold text-[#2B2E30] hover:text-[#0093CB]" @click="isMobileMenuOpen = false">Каталог</a>
        <a href="#directions" class="py-2.5 text-base font-semibold text-[#2B2E30] hover:text-[#0093CB]" @click="isMobileMenuOpen = false">Направления</a>
        <a href="#about" class="py-2.5 text-base font-semibold text-[#2B2E30] hover:text-[#0093CB]" @click="isMobileMenuOpen = false">О компании</a>
        <a href="#news" class="py-2.5 text-base font-semibold text-[#2B2E30] hover:text-[#0093CB]" @click="isMobileMenuOpen = false">Новости</a>
        <a href="#contacts" class="py-2.5 text-base font-semibold text-[#2B2E30] hover:text-[#0093CB]" @click="isMobileMenuOpen = false">Контакты</a>
      </nav>
      <div class="pt-3 border-t border-slate-200">
        <a :href="`tel:${phoneRaw}`" class="block text-base font-bold text-[#2B2E30]">{{ phone }}</a>
      </div>
    </div>

    <!-- Выпадающая панель Поиска для H6 -->
    <div
      v-if="variant === 6 && isSearchOpen"
      class="fixed right-4 sm:right-10 top-20 z-50 w-80 bg-white border border-slate-200 rounded-sm shadow-xl p-4 text-[#2B2E30]"
    >
      <div class="relative flex items-center bg-white border border-slate-300 focus-within:border-[#0093CB] rounded-sm">
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Поиск"
          class="w-full h-9 pl-3 pr-9 text-xs bg-transparent outline-none"
        />
        <button type="button" class="px-2.5 text-slate-400 hover:text-slate-700 cursor-pointer" @click="isSearchOpen = false">✕</button>
      </div>
      <div v-if="searchQuery.trim()" class="mt-2 text-xs text-[#575A5D]">
        По запросу «{{ searchQuery }}» позиции появятся после подключения каталога.
      </div>
    </div>

    <!-- Выпадающая панель Корзины -->
    <div
      v-if="isCartOpen"
      class="fixed right-4 sm:right-10 top-20 z-50 w-80 bg-white border border-slate-200 rounded-sm shadow-xl p-5 text-[#2B2E30] space-y-3"
    >
      <div class="flex items-center justify-between border-b border-slate-100 pb-2.5">
        <span class="text-sm font-bold">Корзина и бронирование</span>
        <button type="button" class="text-slate-400 hover:text-slate-700 cursor-pointer" @click="isCartOpen = false">✕</button>
      </div>
      <p class="text-xs text-[#575A5D] leading-relaxed">
        Корзина пока пуста. После запуска полного каталога здесь можно будет бронировать и оплачивать оборудование онлайн.
      </p>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  variant: {
    type: Number,
    default: 6 // 6 = Prism, 4 = Seacomm floating
  },
  heroDark: {
    type: Boolean,
    default: true
  }
})

const baseUrl = import.meta.env.BASE_URL
const phone = '+7 (495) 725-6006'
const phoneRaw = '+74957256006'

const isMobileMenuOpen = ref(false)
const isCartOpen = ref(false)
const isSearchOpen = ref(false)
const searchQuery = ref('')
const isScrolled = ref(false)

const h6Solid = computed(() => isScrolled.value || !props.heroDark)

function handleScroll() {
  isScrolled.value = window.scrollY > 20
}

function closeSearchDelayed() {
  setTimeout(() => {
    isSearchOpen.value = false
  }, 180)
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
