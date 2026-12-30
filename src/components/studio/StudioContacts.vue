<template>
  <section id="contacts" class="w-full py-12 sm:py-16 scroll-mt-20 transition-colors duration-200" :style="{ backgroundColor: sectionBgColor }">
    <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
      <div class="mb-6 sm:mb-7">
        <h2 class="futura-heading text-2xl sm:text-[30px] font-bold tracking-[-0.015em] transition-colors flex items-center gap-2.5 sm:gap-3" :class="isDark ? 'text-white' : 'text-[#2B2E30]'">
          <img v-if="!prodMode" :src="`${baseUrl}images/radioma-dot.png`" alt="" aria-hidden="true" class="w-[18px] h-[18px] sm:w-[24px] sm:h-[24px] lg:w-[30px] lg:h-[30px] object-contain flex-shrink-0" />
          <span>Контакты</span>
        </h2>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch bg-white border border-slate-200/80 rounded-md overflow-hidden">
        <!-- Левая часть: Центральный офис -->
        <div class="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center">
          <h3 class="text-base sm:text-lg font-bold text-[#2B2E30] border-b border-slate-100 pb-3">
            Центральный офис
          </h3>

          <div class="space-y-4 text-xs sm:text-sm text-[#2B2E30] mt-5">
            <div class="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 sm:gap-2 items-baseline">
              <span class="text-[#575A5D] font-medium">Адрес:</span>
              <div class="font-medium text-[#2B2E30] leading-snug">
                <span>123104, г. Москва, ул. Малая Бронная, д. 2, стр. 1</span>
                <a
                  href="https://www.openstreetmap.org/?mlat=55.759081&mlon=37.598185#map=17/55.759081/37.598185"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="block text-xs font-semibold text-[#0093CB] hover:underline mt-1"
                >
                  Открыть на карте OpenStreetMap
                </a>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 sm:gap-2 items-baseline">
              <span class="text-[#575A5D] font-medium">Телефон:</span>
              <div>
                <a :href="`tel:${phoneRaw}`" class="font-bold text-[#2B2E30] text-base hover:text-[#0093CB] transition-colors">
                  {{ phone }}
                </a>
                <div class="text-xs text-[#575A5D] mt-0.5">Факс: {{ fax }}</div>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 sm:gap-2 items-baseline">
              <span class="text-[#575A5D] font-medium">Электронная почта:</span>
              <div>
                <a :href="`mailto:${email}`" class="font-semibold text-[#0093CB] hover:text-[#007EAF] transition-colors">
                  {{ email }}
                </a>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 sm:gap-2 items-baseline">
              <span class="text-[#575A5D] font-medium">Режим работы:</span>
              <div class="text-[#2B2E30]">
                <div>Понедельник — пятница: с 09:00 до 18:00 (МСК)</div>
                <div class="text-xs text-[#575A5D] mt-0.5">Суббота, воскресенье: выходные дни</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Правая часть: Интерактивная карта OpenStreetMap (не Яндекс) -->
        <div class="lg:col-span-6 overflow-hidden min-h-[340px] sm:min-h-[380px] relative border-t lg:border-t-0 lg:border-l border-slate-200/80">
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=37.5935%2C55.7568%2C37.6029%2C55.7614&layer=mapnik&marker=55.759081%2C37.598185"
            class="w-full h-full border-0 absolute inset-0"
            loading="lazy"
            title="Офис компании РАДИОМА — Москва, ул. Малая Бронная, д. 2, стр. 1 (OpenStreetMap)"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  sectionBgColor: {
    type: String,
    default: '#F1F3F5'
  },
  isDark: {
    type: Boolean,
    default: false
  },
  prodMode: {
    type: Boolean,
    default: false
  }
})

const baseUrl = import.meta.env.BASE_URL
const phone = '+7 (495) 725-6006'
const phoneRaw = '+74957256006'
const fax = '(495) 725-60-08'
const email = 'office@radioma.ru'
</script>
