<template>
  <header class="fixed top-0 left-0 w-full z-40 transition-colors duration-200">
    <!-- Фон хедера: полупрозрачный темный поверх контента (как на dtccodan.com, без blur), белый при открытом мобильном меню -->
    <div
      class="absolute inset-0 transition-colors duration-200 pointer-events-none"
      :class="isMobileMenuOpen
        ? 'bg-white border-b border-slate-200 shadow-md'
        : 'bg-[#071826]/70 border-b border-white/15'"
    ></div>

    <!-- Единая верхняя панель -->
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-14 sm:h-16">
        <!-- Логотип -->
        <router-link
          to="/redesign"
          class="relative flex items-center flex-shrink-0 h-7 sm:h-9 w-[110px] sm:w-[140px] z-20"
          aria-label="РАДИОМА"
        >
          <img
            :src="`${baseUrl}${isMobileMenuOpen ? 'logo-photoroom.png' : 'logo-photoroom-white.png'}`"
            alt="РАДИОМА"
            class="h-full w-auto object-contain object-left pointer-events-none select-none"
          />
        </router-link>

        <!-- Пункты меню (Десктоп) -->
        <nav class="hidden lg:flex items-center gap-7 xl:gap-9 text-sm font-semibold px-4">
          <a
            href="#about"
            class="text-white/95 hover:text-[#7FD3F5] transition-colors whitespace-nowrap cursor-pointer"
            @click="handleNavClick('#about', $event)"
          >
            О компании
          </a>
          <a
            href="#directions"
            class="text-white/95 hover:text-[#7FD3F5] transition-colors whitespace-nowrap cursor-pointer"
            @click="handleNavClick('#directions', $event)"
          >
            Направления
          </a>
          <a
            href="#news"
            class="text-white/95 hover:text-[#7FD3F5] transition-colors whitespace-nowrap cursor-pointer"
            @click="handleNavClick('#news', $event)"
          >
            Новости
          </a>
          <a
            href="#contacts"
            class="text-white/95 hover:text-[#7FD3F5] transition-colors whitespace-nowrap cursor-pointer"
            @click="handleNavClick('#contacts', $event)"
          >
            Контакты
          </a>
        </nav>

        <!-- Контакты справа (Десктоп) -->
        <div class="hidden md:flex items-center gap-5 lg:gap-6 text-right flex-shrink-0">
          <div class="flex flex-col items-end whitespace-nowrap">
            <a
              :href="`tel:${phoneRaw}`"
              class="text-sm sm:text-base font-bold text-white hover:text-[#7FD3F5] transition-colors whitespace-nowrap leading-tight"
            >
              {{ phone }}
            </a>
            <span class="text-[11px] font-medium leading-none mt-1 text-slate-300">
              09:00 - 18:00 по МСК
            </span>
          </div>

          <button
            type="button"
            class="px-4 py-2 text-xs sm:text-sm font-semibold rounded-sm transition-colors duration-150 cursor-pointer text-white bg-[#0093CB] hover:bg-[#007EAF]"
            @click="isContactModalOpen = true"
          >
            Связаться
          </button>
        </div>

        <!-- Мобильная правая часть: бургер-кнопка без подложки -->
        <div class="flex items-center lg:hidden">
          <button
            type="button"
            class="flex items-center justify-center p-1.5 focus:outline-none transition-colors duration-200 cursor-pointer"
            :class="isMobileMenuOpen ? 'text-slate-900 hover:text-[#0093CB]' : 'text-white hover:text-[#7FD3F5]'"
            :aria-expanded="isMobileMenuOpen"
            aria-label="Меню навигации"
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

    <!-- Мобильное выпадающее меню (светлое с четким контрастным текстом) -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isMobileMenuOpen"
        class="relative z-10 lg:hidden bg-white border-t border-slate-200 text-slate-900 shadow-xl px-5 py-4 space-y-4"
      >
        <nav class="flex flex-col divide-y divide-slate-100">
          <a
            href="#about"
            class="py-2.5 text-base font-semibold text-slate-950 hover:text-[#0093CB] transition-colors cursor-pointer"
            @click="handleNavClick('#about', $event)"
          >
            О компании
          </a>
          <a
            href="#directions"
            class="py-2.5 text-base font-semibold text-slate-950 hover:text-[#0093CB] transition-colors cursor-pointer"
            @click="handleNavClick('#directions', $event)"
          >
            Направления
          </a>
          <a
            href="#news"
            class="py-2.5 text-base font-semibold text-slate-950 hover:text-[#0093CB] transition-colors cursor-pointer"
            @click="handleNavClick('#news', $event)"
          >
            Новости
          </a>
          <a
            href="#contacts"
            class="py-2.5 text-base font-semibold text-slate-950 hover:text-[#0093CB] transition-colors cursor-pointer"
            @click="handleNavClick('#contacts', $event)"
          >
            Контакты
          </a>
        </nav>

        <div class="pt-3 border-t border-slate-200 space-y-3 text-xs text-slate-600">
          <div>
            <a
              :href="`tel:${phoneRaw}`"
              class="text-base font-bold text-slate-900 hover:text-[#0093CB] transition-colors"
            >
              {{ phone }}
            </a>
            <div class="text-[11px] font-medium text-slate-500 mt-0.5">
              09:00 - 18:00 по МСК
            </div>
          </div>
          <div>
            <button
              type="button"
              class="w-full py-2.5 px-4 text-xs font-semibold rounded-sm text-white bg-[#0093CB] hover:bg-[#007EAF] transition-colors cursor-pointer text-center"
              @click="isMobileMenuOpen = false; isContactModalOpen = true"
            >
              Связаться
            </button>
          </div>
          <p class="text-[11px] text-slate-500 pt-1 leading-snug">
            ООО «Радиома» — оборудование радиосвязи и навигации с 1995 года
          </p>
        </div>
      </div>
    </transition>

    <FeedbackModal
      v-model="isContactModalOpen"
      title="Связаться с нами"
      subject="Обращение через форму связи в шапке сайта"
    />
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import FeedbackModal from '../FeedbackModal.vue'

const baseUrl = import.meta.env.BASE_URL
const router = useRouter()
const route = useRoute()
const isMobileMenuOpen = ref(false)
const isContactModalOpen = ref(false)

const phone = '+7 (495) 725-6006'
const phoneRaw = '+74957256006'

function handleNavClick(hash, event) {
  if (event) {
    event.preventDefault()
  }
  isMobileMenuOpen.value = false

  if (route.path === '/redesign' || route.path === '/v2') {
    const target = document.querySelector(hash)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
      window.history.pushState(null, '', hash)
      return
    }
  }

  router.push({ path: '/redesign', hash })
}
</script>
