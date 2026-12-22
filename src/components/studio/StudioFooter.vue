<template>
  <footer class="w-full bg-[#1B2228] text-slate-300 border-t border-slate-800 py-10 sm:py-12">
    <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div class="md:col-span-5 space-y-4">
          <div>
            <img :src="`${baseUrl}logo-white.png`" alt="РАДИОМА" class="h-14 sm:h-16 w-auto object-contain object-left" />
          </div>
          <p class="text-xs text-slate-400 leading-relaxed max-w-sm">
            Компания РАДИОМА — отечественные ведомственные системы радиосвязи, безопасности мореплавания и навигации с 1995 года.
          </p>
        </div>

        <div class="md:col-span-4 space-y-2 text-xs">
          <div class="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
            Разделы сайта
          </div>
          <div class="flex flex-col space-y-2 text-slate-300">
            <router-link v-if="shopEnabled" :to="{ path: prodMode ? '/' : '/studio', hash: '#catalog' }" class="hover:text-white transition-colors">Каталог оборудования</router-link>
            <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#directions' }" class="hover:text-white transition-colors">Направления деятельности</router-link>
            <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#about' }" class="hover:text-white transition-colors">О компании</router-link>
            <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#news' }" class="hover:text-white transition-colors">Новости</router-link>
            <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#contacts' }" class="hover:text-white transition-colors">Контакты</router-link>
          </div>
        </div>

        <div class="md:col-span-3 space-y-2 text-xs text-slate-400">
          <div class="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
            Связь с предприятием
          </div>
          <div>
            <span class="block text-[10px] text-slate-500 uppercase">Телефон:</span>
            <a href="tel:+74957256006" class="text-white font-bold hover:text-[#7FD3F5] transition-colors">
              +7 (495) 725-6006
            </a>
          </div>
          <div>
            <span class="block text-[10px] text-slate-500 uppercase">Электронная почта:</span>
            <a href="mailto:office@radioma.ru" class="text-white hover:text-[#7FD3F5] transition-colors">
              office@radioma.ru
            </a>
          </div>
          <div class="pt-1">
            <span class="block text-[10px] text-slate-500 uppercase">Центральный офис:</span>
            <span class="text-slate-300">123104, г. Москва, ул. Малая Бронная, д. 2, стр. 1</span>
          </div>
        </div>
      </div>

      <div class="border-t border-slate-800/80 pt-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
        <div>
          © РАДИОМА 1995–2026. Все права защищены.
        </div>
        <div class="flex items-center gap-3 sm:gap-4 flex-wrap text-slate-400">
          <router-link :to="prodMode ? '/privacy' : '/studio/privacy'" class="hover:text-white transition-colors">
            Политика конфиденциальности
          </router-link>
          <span class="text-slate-600 hidden sm:inline">•</span>
          <router-link :to="prodMode ? '/consent' : '/studio/consent'" class="hover:text-white transition-colors">
            Согласие на обработку персональных данных
          </router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
defineProps({
  shopEnabled: {
    type: Boolean,
    default: true
  },
  prodMode: {
    type: Boolean,
    default: false
  }
})

const baseUrl = import.meta.env.BASE_URL
</script>
