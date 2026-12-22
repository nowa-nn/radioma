<template>
  <header
    class="w-full text-[#2B2E30]"
    :class="[
      (overlayHero || variant === 6) ? 'fixed top-0 left-0 z-40' : 'sticky top-0 z-40',
      (variant === 4 || variant === 6) ? 'bg-transparent' : 'bg-white'
    ]"
  >
    <!-- ========================================================= -->
    <!-- ВАРИАНТ H1: Двухуровневый хедер (без кнопки «Связаться», демо-кнопка каталога) -->
    <!-- ========================================================= -->
    <template v-if="variant === 1">
      <div class="border-b border-slate-200 bg-white">
        <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-14 flex items-center justify-between gap-4 lg:gap-8">
          <router-link to="/studio" class="flex-shrink-0 flex items-center h-9 sm:h-10 w-auto" aria-label="РАДИОМА">
            <img :src="`${baseUrl}logo-photoroom.png`" alt="РАДИОМА" class="h-full w-auto object-contain object-left select-none" />
          </router-link>

          <div class="hidden md:block flex-1 max-w-md lg:max-w-lg relative">
            <div class="relative flex items-center bg-white border border-slate-300 hover:border-slate-400 focus-within:border-[#0093CB] rounded-sm transition-colors">
              <input
                v-model="searchQuery"
                type="search"
                placeholder="Поиск"
                class="w-full h-9 pl-3.5 pr-10 text-[13px] bg-transparent outline-none text-[#2B2E30] placeholder:text-slate-400"
                @focus="isSearchOpen = true"
                @blur="closeSearchDelayed"
              />
              <span class="absolute right-0 top-0 bottom-0 w-9 flex items-center justify-center text-slate-400 pointer-events-none border-l border-slate-200">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                </svg>
              </span>
            </div>

            <div
              v-if="isSearchOpen && searchQuery.trim().length > 0"
              class="absolute left-0 right-0 top-10 bg-white border border-slate-200 shadow-lg overflow-hidden z-50"
            >
              <div v-if="filteredResults.length" class="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                <div
                  v-for="res in filteredResults"
                  :key="res.id"
                  class="flex items-center justify-between px-4 py-2.5 hover:bg-[#F3F3F4] transition-colors text-xs cursor-default"
                >
                  <div>
                    <div class="font-semibold text-[#2B2E30]">{{ res.title }}</div>
                    <div class="text-[11px] text-[#575A5D]">{{ res.subtitle }}</div>
                  </div>
                  <span class="text-[#0093CB] font-semibold ml-3">→</span>
                </div>
              </div>
              <div v-else class="px-4 py-3 text-xs text-[#575A5D]">
                По запросу «{{ searchQuery }}» позиции появятся после подключения каталога.
              </div>
            </div>
          </div>

          <div class="hidden md:flex items-center gap-5 lg:gap-6 flex-shrink-0">
            <div class="flex flex-col items-end whitespace-nowrap leading-tight">
              <a :href="`tel:${phoneRaw}`" class="text-sm font-bold text-[#2B2E30] hover:text-[#0093CB] transition-colors">
                {{ phone }}
              </a>
              <span class="text-[11px] text-[#575A5D] mt-0.5">
                09:00 - 18:00 по МСК
              </span>
            </div>

            <button
              type="button"
              class="h-9 px-4 bg-[#0093CB] hover:bg-[#007EAF] text-white text-xs font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              @click="isContactModalOpen = true"
            >
              Связаться
            </button>

            <button
              v-if="shopEnabled"
              type="button"
              class="p-1 text-[#2B2E30] hover:text-[#0093CB] transition-colors cursor-pointer focus:outline-none"
              aria-label="Корзина"
              @click="isCartOpen = !isCartOpen"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
          </div>

          <div class="flex items-center gap-3 md:hidden">
            <a
              :href="`tel:${phoneRaw}`"
              class="p-1 text-[#2B2E30] hover:text-[#0093CB] transition-colors focus:outline-none"
              aria-label="Позвонить"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </a>
            <button
              v-if="shopEnabled"
              type="button"
              class="p-1 text-[#2B2E30] hover:text-[#0093CB] cursor-pointer focus:outline-none"
              aria-label="Корзина"
              @click="isCartOpen = !isCartOpen"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>

            <button
              type="button"
              class="p-1.5 text-[#2B2E30] hover:text-[#0093CB] cursor-pointer focus:outline-none"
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

      <div class="hidden md:block bg-white border-b border-slate-200">
        <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-10 flex items-center justify-between">
          <nav class="flex items-center gap-7 lg:gap-9 text-[13px] font-semibold text-[#2B2E30]">
            <a href="#directions" class="hover:text-[#0093CB] transition-colors">Направления</a>
            <a href="#services" class="hover:text-[#0093CB] transition-colors">Сервис и ремонт</a>
            <a href="#news" class="hover:text-[#0093CB] transition-colors">Новости</a>
            <a href="#about" class="hover:text-[#0093CB] transition-colors">О компании</a>
            <a href="#contacts" class="hover:text-[#0093CB] transition-colors">Контакты</a>
          </nav>

          <!-- Чисто демонстрационная кнопка каталога (без функционала) -->
          <button
            v-if="shopEnabled"
            type="button"
            class="h-8 px-4 bg-[#0093CB] text-white inline-flex items-center gap-2 text-xs font-semibold rounded-sm cursor-default select-none"
          >
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span>Каталог оборудования</span>
          </button>
        </div>
      </div>
    </template>

    <!-- ========================================================= -->
    <!-- ВАРИАНТ H2: Одноуровневый минималистичный (по скриншоту) -->
    <!-- ========================================================= -->
    <template v-else-if="variant === 2">
      <div class="border-b border-slate-200 bg-white">
        <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4 lg:gap-8">
          <router-link to="/studio" class="flex-shrink-0 flex items-center h-9 sm:h-10 w-auto" aria-label="РАДИОМА">
            <img :src="`${baseUrl}logo-photoroom.png`" alt="РАДИОМА" class="h-full w-auto object-contain object-left select-none" />
          </router-link>

          <nav class="hidden lg:flex items-center gap-6 xl:gap-8 text-[11px] font-semibold uppercase tracking-wider text-[#2B2E30]">
            <a href="#directions" class="hover:text-[#0093CB] transition-colors">Направления</a>
            <a href="#services" class="hover:text-[#0093CB] transition-colors">Сервис и ремонт</a>
            <a href="#news" class="hover:text-[#0093CB] transition-colors">Новости</a>
            <a href="#about" class="hover:text-[#0093CB] transition-colors">О компании</a>
            <a href="#contacts" class="hover:text-[#0093CB] transition-colors">Контакты</a>
          </nav>

          <div class="hidden md:flex items-center gap-4 flex-shrink-0">
            <div class="relative w-56 lg:w-64">
              <input
                v-model="searchQuery"
                type="search"
                placeholder="Поиск"
                class="w-full h-9 pl-3 pr-9 text-[11px] uppercase tracking-wider bg-white border border-slate-200 focus:border-[#0093CB] outline-none text-[#2B2E30] placeholder:text-slate-400"
                @focus="isSearchOpen = true"
                @blur="closeSearchDelayed"
              />
              <svg class="w-4 h-4 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
              </svg>

              <div
                v-if="isSearchOpen && searchQuery.trim().length > 0"
                class="absolute left-0 right-0 top-10 bg-white border border-slate-200 shadow-lg overflow-hidden z-50"
              >
                <div v-if="filteredResults.length" class="divide-y divide-slate-100 max-h-64 overflow-y-auto">
                  <router-link
                    v-for="res in filteredResults"
                    :key="res.id"
                    :to="`/redesign/directions/${res.id}`"
                    class="flex items-center justify-between px-3.5 py-2.5 hover:bg-[#F3F3F4] transition-colors text-xs"
                  >
                    <div>
                      <div class="font-semibold text-[#2B2E30]">{{ res.title }}</div>
                      <div class="text-[11px] text-[#575A5D]">{{ res.subtitle }}</div>
                    </div>
                    <span class="text-[#0093CB] font-semibold ml-3">→</span>
                  </router-link>
                </div>
                <div v-else class="px-3.5 py-3 text-xs text-[#575A5D]">
                  По запросу «{{ searchQuery }}» позиции появятся после подключения каталога.
                </div>
              </div>
            </div>

            <button
              type="button"
              class="h-9 px-4 bg-[#0093CB] hover:bg-[#007EAF] text-white text-xs font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              @click="isContactModalOpen = true"
            >
              Связаться
            </button>

            <button
              v-if="shopEnabled"
              type="button"
              class="p-1 text-[#2B2E30] hover:text-[#0093CB] transition-colors cursor-pointer focus:outline-none"
              aria-label="Корзина"
              @click="isCartOpen = !isCartOpen"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
          </div>

          <div class="flex items-center gap-3 md:hidden">
            <a
              :href="`tel:${phoneRaw}`"
              class="p-1 text-[#2B2E30] hover:text-[#0093CB] transition-colors focus:outline-none"
              aria-label="Позвонить"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </a>
            <button
              v-if="shopEnabled"
              type="button"
              class="p-1 text-[#2B2E30] hover:text-[#0093CB] cursor-pointer focus:outline-none"
              aria-label="Корзина"
              @click="isCartOpen = !isCartOpen"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>

            <button
              type="button"
              class="p-1.5 text-[#2B2E30] hover:text-[#0093CB] cursor-pointer focus:outline-none"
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
    </template>

    <!-- ========================================================= -->
    <!-- ВАРИАНТ H3: Коммерческий (на базе /commerce, голубой верхний ярус) -->
    <!-- ========================================================= -->
    <template v-else-if="variant === 3">
      <!-- Верхний служебный ярус: переключается между фирменным голубым и белым -->
      <div
        class="hidden md:block text-xs transition-colors"
        :class="h3TopColor === 'blue'
          ? 'bg-[#0093CB] text-white'
          : 'bg-white text-slate-600 border-b border-slate-200'"
      >
        <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-between gap-4">
          <div class="flex items-center gap-5">
            <span class="flex items-center gap-1.5">
              <svg
                class="w-3.5 h-3.5 flex-shrink-0"
                :class="h3TopColor === 'blue' ? 'text-white/95' : 'text-[#111111]'"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>г. Москва, ул. Малая Бронная, д. 2, стр. 1</span>
            </span>
            <a
              href="mailto:office@radioma.ru"
              class="flex items-center gap-1.5 transition-colors"
              :class="h3TopColor === 'blue' ? 'hover:text-white/80' : 'hover:text-[#0093CB]'"
            >
              <svg
                class="w-3.5 h-3.5 flex-shrink-0"
                :class="h3TopColor === 'blue' ? 'text-white/95' : 'text-[#111111]'"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>office@radioma.ru</span>
            </a>
          </div>
          <nav
            class="flex items-center gap-5 font-medium"
            :class="h3TopColor === 'blue' ? 'text-white/95' : 'text-slate-600'"
          >
            <a href="#directions" class="transition-colors" :class="h3TopColor === 'blue' ? 'hover:text-white/80' : 'hover:text-[#0093CB]'">Направления</a>
            <a href="#services" class="transition-colors" :class="h3TopColor === 'blue' ? 'hover:text-white/80' : 'hover:text-[#0093CB]'">Сервис и ремонт</a>
            <a href="#news" class="transition-colors" :class="h3TopColor === 'blue' ? 'hover:text-white/80' : 'hover:text-[#0093CB]'">Новости</a>
            <a href="#about" class="transition-colors" :class="h3TopColor === 'blue' ? 'hover:text-white/80' : 'hover:text-[#0093CB]'">О компании</a>
            <a href="#contacts" class="transition-colors" :class="h3TopColor === 'blue' ? 'hover:text-white/80' : 'hover:text-[#0093CB]'">Контакты</a>
          </nav>
        </div>
      </div>

      <!-- Основная панель хедера -->
      <div class="border-b border-slate-200 bg-white">
        <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[70px] flex items-center justify-between gap-4">
          <router-link to="/studio" class="flex items-center flex-shrink-0 h-8 sm:h-9 w-auto" aria-label="РАДИОМА">
            <img :src="`${baseUrl}logo-photoroom.png`" alt="РАДИОМА" class="h-full w-auto object-contain select-none" />
          </router-link>

          <!-- Голубая кнопка каталога вплотную рядом с полем поиска (десктоп) -->
          <div class="hidden lg:flex items-center flex-1 max-w-xl gap-0 mx-4">
            <button
              v-if="shopEnabled"
              type="button"
              class="inline-flex items-center gap-2 px-4 h-9 bg-[#0093CB] hover:bg-[#007EAF] text-white text-xs font-semibold rounded-l transition-colors flex-shrink-0 cursor-default"
            >
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              <span>Каталог</span>
            </button>
            <div class="relative flex-1">
              <input
                v-model="searchQuery"
                type="search"
                placeholder="Поиск"
                class="w-full h-9 pl-3.5 pr-9 text-xs bg-slate-50 border border-slate-300 focus:bg-white focus:border-[#0093CB] focus:outline-none transition-colors text-[#2B2E30] placeholder:text-slate-400"
                :class="shopEnabled ? 'border-l-0 rounded-r' : 'rounded'"
                @focus="isSearchOpen = true"
                @blur="closeSearchDelayed"
              />
              <svg class="w-4 h-4 text-[#111111] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
              </svg>
            </div>
          </div>

          <!-- Контакты, кнопка «Связаться» и корзина справа -->
          <div class="hidden md:flex items-center gap-4 flex-shrink-0">
            <div class="text-right leading-tight">
              <a :href="`tel:${phoneRaw}`" class="block text-sm sm:text-base font-bold text-slate-900 hover:text-[#0093CB] transition-colors">
                {{ phone }}
              </a>
              <span class="block text-[11px] text-slate-500 mt-0.5">09:00 - 18:00 по МСК</span>
            </div>
            <button
              type="button"
              class="px-4 py-2.5 bg-[#0093CB] hover:bg-[#007EAF] text-white text-xs sm:text-sm font-semibold rounded transition-colors cursor-pointer"
              @click="isContactModalOpen = true"
            >
              Связаться
            </button>

            <button
              v-if="shopEnabled"
              type="button"
              class="p-1 text-[#2B2E30] hover:text-[#0093CB] transition-colors cursor-pointer focus:outline-none"
              aria-label="Корзина"
              @click="isCartOpen = !isCartOpen"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
          </div>

          <!-- Мобильная правая группа -->
          <div class="flex items-center gap-3 md:hidden">
            <a
              :href="`tel:${phoneRaw}`"
              class="p-1 text-[#2B2E30] hover:text-[#0093CB] transition-colors focus:outline-none"
              aria-label="Позвонить"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </a>
            <button
              v-if="shopEnabled"
              type="button"
              class="p-1 text-[#2B2E30] hover:text-[#0093CB] cursor-pointer focus:outline-none"
              aria-label="Корзина"
              @click="isCartOpen = !isCartOpen"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
            <button
              type="button"
              class="p-1.5 text-[#2B2E30] hover:text-[#0093CB] cursor-pointer focus:outline-none"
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
    </template>

    <!-- ========================================================= -->
    <!-- ВАРИАНТ H4: Плавающий со скругленными углами (цвета Радиомы, без своей моб. версии) -->
    <!-- ========================================================= -->
    <template v-else-if="variant === 4">
      <div
        class="bg-white md:bg-transparent"
        :class="overlayHero ? 'md:fixed md:top-0 md:left-0 md:w-full md:z-40' : ''"
      >
        <div class="max-w-[1360px] mx-auto px-0 md:px-6 lg:px-10">
          <div class="bg-white md:rounded-b-[20px] md:shadow-[0_3px_6px_rgba(0,0,0,0.16)] border-b md:border-b-0 border-slate-200 px-4 sm:px-7">
            <!-- Верхний ярус (Десктоп) -->
            <div class="hidden md:flex items-center justify-between h-[66px] gap-6">
              <router-link :to="prodMode ? '/' : '/studio'" class="flex items-center h-9 w-auto flex-shrink-0" aria-label="РАДИОМА">
                <img :src="`${baseUrl}logo-photoroom.png`" alt="РАДИОМА" class="h-full w-auto object-contain select-none" />
              </router-link>

              <!-- Голубая кнопка Каталог в слиянии со строкой поиска -->
              <div class="flex-1 max-w-xl flex items-center gap-0 relative">
                <button
                  v-if="shopEnabled"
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
                    class="w-full h-9 pl-3.5 pr-9 text-[13px] bg-white border border-slate-200 focus:border-[#0093CB] outline-none text-slate-800 placeholder:text-slate-400"
                    :class="shopEnabled ? 'border-l-0 rounded-r-[8px]' : 'rounded-[8px]'"
                    @focus="isSearchOpen = true"
                    @blur="closeSearchDelayed"
                  />
                  <svg class="w-4 h-4 text-[#2B2E30] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                  </svg>
                </div>
                <div
                  v-if="isSearchOpen && searchQuery.trim().length > 0"
                  class="absolute left-0 right-0 top-10 bg-white border border-slate-200 rounded-md shadow-lg overflow-hidden z-50"
                >
                  <div v-if="filteredResults.length" class="divide-y divide-slate-100 max-h-64 overflow-y-auto">
                    <router-link
                      v-for="res in filteredResults"
                      :key="`${res.id}-${res.title}`"
                      :to="res.to"
                      class="flex items-center justify-between px-3.5 py-2.5 hover:bg-[#F3F3F4] transition-colors text-xs"
                    >
                      <div>
                        <div class="font-semibold text-[#2B2E30]">{{ res.title }}</div>
                        <div class="text-[11px] text-[#575A5D]">{{ res.subtitle }}</div>
                      </div>
                      <span class="text-[#0093CB] font-semibold ml-3">→</span>
                    </router-link>
                  </div>
                  <div v-else class="px-3.5 py-3 text-xs text-[#575A5D]">
                    По запросу «{{ searchQuery }}» ничего не найдено.
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-5 flex-shrink-0 text-[#2B2E30]">
                <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#contacts' }" class="flex flex-col items-center gap-0.5 text-[11px] font-medium hover:text-[#0093CB] transition-colors">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Контакты</span>
                </router-link>
                <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#about' }" class="flex flex-col items-center gap-0.5 text-[11px] font-medium hover:text-[#0093CB] transition-colors">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>Компания</span>
                </router-link>
                <button
                  v-if="shopEnabled"
                  type="button"
                  class="flex flex-col items-center gap-0.5 text-[11px] font-medium hover:text-[#0093CB] transition-colors cursor-pointer focus:outline-none"
                  aria-label="Корзина"
                  @click="isCartOpen = !isCartOpen"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span>Корзина</span>
                </button>
              </div>
            </div>

            <!-- Нижний ярус (Десктоп) -->
            <div class="hidden md:flex items-center justify-between h-9 pb-2 text-[13px] font-medium text-[#2B2E30]">
              <nav class="flex items-center gap-6">
                <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#directions' }" class="hover:text-[#0093CB] transition-colors">Направления</router-link>
                <router-link :to="`${prodMode ? '' : '/studio'}/directions/maintenance`" class="hover:text-[#0093CB] transition-colors">Сервис и ремонт</router-link>
                <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#news' }" class="hover:text-[#0093CB] transition-colors">Новости</router-link>
                <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#contacts' }" class="hover:text-[#0093CB] transition-colors">Контакты</router-link>
              </nav>
              <a :href="`tel:${phoneRaw}`" class="inline-flex items-center gap-1.5 font-bold text-[#2B2E30] hover:text-[#0093CB] transition-colors">
                <svg class="w-3.5 h-3.5 text-[#0093CB]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                </svg>
                <span>{{ phone }}</span>
              </a>
            </div>

            <!-- Стандартная мобильная панель (без отдельного дизайна для H4) -->
            <div class="flex md:hidden items-center justify-between h-16">
              <router-link :to="prodMode ? '/' : '/studio'" class="flex-shrink-0 flex items-center h-9 w-auto" aria-label="РАДИОМА">
                <img :src="`${baseUrl}logo-photoroom.png`" alt="РАДИОМА" class="h-full w-auto object-contain select-none" />
              </router-link>
              <div class="flex items-center gap-3">
                <a :href="`tel:${phoneRaw}`" class="p-1 text-[#2B2E30] hover:text-[#0093CB]" aria-label="Позвонить">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </a>
                <button v-if="shopEnabled" type="button" class="p-1 text-[#2B2E30] hover:text-[#0093CB] cursor-pointer" aria-label="Корзина" @click="isCartOpen = !isCartOpen">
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

    <!-- ========================================================= -->
    <!-- ВАРИАНТ H5: На всю ширину экрана (как H4, без закруглений) -->
    <!-- ========================================================= -->
    <template v-else-if="variant === 5">
      <div class="w-full bg-white border-b border-slate-200 shadow-sm">
        <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <!-- Верхний ярус (Десктоп) -->
          <div class="hidden md:flex items-center justify-between h-[66px] gap-6">
            <router-link to="/studio" class="flex items-center h-9 w-auto flex-shrink-0" aria-label="РАДИОМА">
              <img :src="`${baseUrl}logo-photoroom.png`" alt="РАДИОМА" class="h-full w-auto object-contain select-none" />
            </router-link>

            <div class="flex-1 max-w-xl flex items-center gap-0 relative">
              <button
                v-if="shopEnabled"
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
                  class="w-full h-9 pl-3.5 pr-9 text-[13px] bg-white border border-slate-200 focus:border-[#0093CB] outline-none text-slate-800 placeholder:text-slate-400"
                  :class="shopEnabled ? 'border-l-0 rounded-r-[8px]' : 'rounded-[8px]'"
                  @focus="isSearchOpen = true"
                  @blur="closeSearchDelayed"
                />
                <svg class="w-4 h-4 text-[#2B2E30] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                </svg>
              </div>
              <div
                v-if="isSearchOpen && searchQuery.trim().length > 0"
                class="absolute left-0 right-0 top-10 bg-white border border-slate-200 rounded-md shadow-lg overflow-hidden z-50"
              >
                <div v-if="filteredResults.length" class="divide-y divide-slate-100 max-h-64 overflow-y-auto">
                  <router-link
                    v-for="res in filteredResults"
                    :key="res.id"
                    :to="`/redesign/directions/${res.id}`"
                    class="flex items-center justify-between px-3.5 py-2.5 hover:bg-[#F3F3F4] transition-colors text-xs"
                  >
                    <div>
                      <div class="font-semibold text-[#2B2E30]">{{ res.title }}</div>
                      <div class="text-[11px] text-[#575A5D]">{{ res.subtitle }}</div>
                    </div>
                    <span class="text-[#0093CB] font-semibold ml-3">→</span>
                  </router-link>
                </div>
                <div v-else class="px-3.5 py-3 text-xs text-[#575A5D]">
                  По запросу «{{ searchQuery }}» позиции появятся после подключения каталога.
                </div>
              </div>
            </div>

            <div class="flex items-center gap-5 flex-shrink-0 text-[#2B2E30]">
              <a href="#contacts" class="flex flex-col items-center gap-0.5 text-[11px] font-medium hover:text-[#0093CB] transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Контакты</span>
              </a>
              <a href="#about" class="flex flex-col items-center gap-0.5 text-[11px] font-medium hover:text-[#0093CB] transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span>Компания</span>
              </a>
              <button
                v-if="shopEnabled"
                type="button"
                class="flex flex-col items-center gap-0.5 text-[11px] font-medium hover:text-[#0093CB] transition-colors cursor-pointer focus:outline-none"
                aria-label="Корзина"
                @click="isCartOpen = !isCartOpen"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

          <!-- Стандартная мобильная панель -->
          <div class="flex md:hidden items-center justify-between h-16">
            <router-link to="/studio" class="flex-shrink-0 flex items-center h-9 w-auto" aria-label="РАДИОМА">
              <img :src="`${baseUrl}logo-photoroom.png`" alt="РАДИОМА" class="h-full w-auto object-contain select-none" />
            </router-link>
            <div class="flex items-center gap-3">
              <a :href="`tel:${phoneRaw}`" class="p-1 text-[#2B2E30] hover:text-[#0093CB]" aria-label="Позвонить">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </a>
              <button v-if="shopEnabled" type="button" class="p-1 text-[#2B2E30] hover:text-[#0093CB] cursor-pointer" aria-label="Корзина" @click="isCartOpen = !isCartOpen">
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
    </template>

    <!-- ========================================================= -->
    <!-- ВАРИАНТ H6: В стиле Prism (прозрачный сверху -> матовый на скролле) -->
    <!-- ========================================================= -->
    <template v-else-if="variant === 6">
      <div
        class="fixed top-0 left-0 w-full z-40 transition-all duration-300"
        :class="h6Solid
          ? 'bg-white text-[#171719] shadow-[0_10px_32px_rgba(20,20,22,0.07)] h-16 sm:h-[70px]'
          : 'bg-transparent text-white h-16 sm:h-[82px]'"
      >
        <div
          v-if="!h6Solid"
          class="absolute inset-x-0 top-0 h-[150%] pointer-events-none"
          style="background: linear-gradient(rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 100%);"
        ></div>
        <div class="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-full grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
          <router-link to="/studio" class="justify-self-start flex items-center h-8 sm:h-9 w-auto" aria-label="РАДИОМА">
            <img
              :src="`${baseUrl}${h6Solid ? 'logo-photoroom.png' : 'logo-photoroom-white.png'}`"
              alt="РАДИОМА"
              class="h-full w-auto object-contain select-none"
            />
          </router-link>

          <nav class="hidden md:flex items-center justify-self-center gap-6 lg:gap-8 text-[14px] font-semibold">
            <a v-if="shopEnabled" href="#catalog" class="hover:opacity-75 transition-opacity">Каталог</a>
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
              v-if="shopEnabled"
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
    <div
      v-if="isMobileMenuOpen"
      class="absolute left-0 right-0 top-full z-50 md:hidden bg-white border-t border-slate-200 text-[#2B2E30] shadow-xl px-5 py-4 space-y-4"
    >
      <div class="relative flex items-center bg-white border border-slate-300 focus-within:border-[#0093CB] rounded-sm">
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Поиск"
          class="w-full h-10 pl-3.5 pr-10 text-sm bg-transparent outline-none"
        />
        <span class="absolute right-0 top-0 bottom-0 w-10 flex items-center justify-center text-slate-400 pointer-events-none border-l border-slate-200">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
          </svg>
        </span>
      </div>
      <nav class="flex flex-col divide-y divide-slate-100">
        <router-link v-if="shopEnabled" to="/studio/catalog" class="py-2.5 text-base font-semibold text-[#0093CB] hover:text-[#007EAF]" @click="isMobileMenuOpen = false">Каталог</router-link>
        <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#directions' }" class="py-2.5 text-base font-semibold text-[#2B2E30] hover:text-[#0093CB]" @click="isMobileMenuOpen = false">Направления</router-link>
        <router-link :to="`${prodMode ? '' : '/studio'}/directions/maintenance`" class="py-2.5 text-base font-semibold text-[#2B2E30] hover:text-[#0093CB]" @click="isMobileMenuOpen = false">Сервис и ремонт</router-link>
        <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#news' }" class="py-2.5 text-base font-semibold text-[#2B2E30] hover:text-[#0093CB]" @click="isMobileMenuOpen = false">Новости</router-link>
        <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#about' }" class="py-2.5 text-base font-semibold text-[#2B2E30] hover:text-[#0093CB]" @click="isMobileMenuOpen = false">О компании</router-link>
        <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#contacts' }" class="py-2.5 text-base font-semibold text-[#2B2E30] hover:text-[#0093CB]" @click="isMobileMenuOpen = false">Контакты</router-link>
      </nav>
      <div class="pt-3 border-t border-slate-200">
        <a :href="`tel:${phoneRaw}`" class="block text-base font-bold text-[#2B2E30]">{{ phone }}</a>
      </div>
    </div>

    <!-- Выпадающая панель Корзины / Бронирования -->
    <div
      v-if="isCartOpen"
      class="fixed right-4 sm:right-8 top-20 z-50 w-80 bg-white border border-slate-200 rounded-sm shadow-xl p-5 text-[#2B2E30] space-y-3"
    >
      <div class="flex items-center justify-between border-b border-slate-100 pb-2.5">
        <span class="text-sm font-bold">Корзина и бронирование</span>
        <button type="button" class="text-slate-400 hover:text-slate-700 cursor-pointer" @click="isCartOpen = false">✕</button>
      </div>
      <p class="text-xs text-[#575A5D] leading-relaxed">
        Корзина пока пуста. После запуска полного каталога здесь можно будет бронировать и оплачивать оборудование онлайн.
      </p>
    </div>

    <FeedbackModal
      v-model="isContactModalOpen"
      title="Связаться с нами"
      subject="Обращение через форму связи в шапке сайта"
    />
  </header>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import FeedbackModal from '../FeedbackModal.vue'
import directionsData from '../../data/directions.json'
import { studioCatalogProducts } from '../../data/studioCatalog.js'

const emit = defineEmits(['update:catalogSearch'])

const props = defineProps({
  variant: {
    type: Number,
    default: 1 // 1 = Двухуровневый, 2 = Одноуровневый, 3 = Коммерческий, 4 = Seacomm, 5 = Seacomm full, 6 = Prism
  },
  h3TopColor: {
    type: String,
    default: 'blue' // 'blue' | 'white'
  },
  overlayHero: {
    type: Boolean,
    default: false
  },
  heroDark: {
    type: Boolean,
    default: true
  },
  shopEnabled: {
    type: Boolean,
    default: true
  },
  prodMode: {
    type: Boolean,
    default: false
  },
  useCatalogSearch: {
    type: Boolean,
    default: false
  },
  catalogSearch: {
    type: String,
    default: ''
  }
})

const isScrolled = ref(false)
const h6Solid = computed(() => isScrolled.value || !props.heroDark)

function handleScroll() {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const baseUrl = import.meta.env.BASE_URL
const phone = '+7 (495) 725-6006'
const phoneRaw = '+74957256006'

const isMobileMenuOpen = ref(false)
const isContactModalOpen = ref(false)
const isCartOpen = ref(false)
const isSearchOpen = ref(false)
const searchQuery = ref(props.useCatalogSearch ? props.catalogSearch : '')

watch(
  () => props.catalogSearch,
  (val) => {
    if (props.useCatalogSearch && val !== searchQuery.value) {
      searchQuery.value = val
    }
  }
)

watch(searchQuery, (val) => {
  if (props.useCatalogSearch) {
    emit('update:catalogSearch', val)
  }
})

const searchIndex = computed(() => {
  const entries = []
  for (const dir of directionsData) {
    entries.push({
      id: dir.id,
      title: dir.shortTitle,
      subtitle: dir.category || 'Направление деятельности',
      to: `${props.prodMode ? '' : '/studio'}/directions/${dir.id}`
    })
    if (Array.isArray(dir.equipment)) {
      for (const eq of dir.equipment) {
        entries.push({
          id: dir.id,
          title: eq.name,
          subtitle: `${dir.shortTitle} · ${eq.type}`,
          to: `${props.prodMode ? '' : '/studio'}/directions/${dir.id}`
        })
      }
    }
  }
  return entries
})

const filteredResults = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return []
  if (props.useCatalogSearch) {
    return studioCatalogProducts
      .filter((p) => {
        const hay = `${p.name} ${p.sku} ${p.brand} ${p.subcategory} ${p.specs} ${p.description}`.toLowerCase()
        return hay.includes(q)
      })
      .slice(0, 8)
      .map((p) => ({
        id: p.id,
        title: p.name,
        subtitle: `${p.brand} · ${p.subcategory} · Арт. ${p.sku}`,
        to: `/studio/catalog/${p.id}`
      }))
  }
  return searchIndex.value
    .filter(item => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q))
    .slice(0, 6)
})

function closeSearchDelayed() {
  setTimeout(() => {
    isSearchOpen.value = false
  }, 180)
}
</script>
