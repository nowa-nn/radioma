<template>
  <!-- Светло-серая полноширинная плашка #F3F3F4 для контактов -->
  <section id="contacts" class="w-full bg-[#F3F3F4] py-14 sm:py-20 scroll-mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="mb-8 sm:mb-10">
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2B2E30] tracking-tight leading-tight">
          Контакты
        </h2>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div class="lg:col-span-6 bg-white border-t-[3px] border-[#0093CB] p-6 sm:p-8 flex flex-col justify-center h-full">
          <div>
            <h3 class="text-base sm:text-lg font-bold text-[#2B2E30] border-b border-slate-100 pb-3">
              Центральный офис
            </h3>

            <div class="space-y-4 text-xs sm:text-sm text-[#2B2E30] mt-5">
              <div class="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-2 items-baseline">
                <span class="text-[#575A5D] font-medium">Адрес:</span>
                <div class="font-medium text-[#2B2E30] leading-snug">
                  <span class="lg:whitespace-nowrap">123104, г. Москва, ул. Малая Бронная, д. 2, стр. 1</span>
                  <a
                    href="https://yandex.ru/maps/?text=123104%2C%20%D0%B3.%20%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D1%83%D0%BB.%20%D0%9C%D0%B0%D0%BB%D0%B0%D1%8F%20%D0%91%D1%80%D0%BE%D0%BD%D0%BD%D0%B0%D1%8F%2C%20%D0%B4.%202%2C%20%D1%81%D1%82%D1%80.%201"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="block text-xs font-semibold text-[#0093CB] hover:underline mt-1"
                  >
                    Показать на Яндекс.Картах →
                  </a>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-2 items-baseline">
                <span class="text-[#575A5D] font-medium">Телефон:</span>
                <div>
                  <a :href="`tel:${phoneRaw}`" class="font-bold text-[#2B2E30] text-base hover:text-[#0093CB] transition-colors">
                    {{ phone }}
                  </a>
                  <div class="text-xs text-[#575A5D] mt-0.5">Факс: {{ fax }}</div>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-2 items-baseline">
                <span class="text-[#575A5D] font-medium">Электронная почта:</span>
                <div>
                  <a :href="`mailto:${email}`" class="font-semibold text-[#0093CB] hover:text-[#007EAF] transition-colors">
                    {{ email }}
                  </a>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-2 items-baseline">
                <span class="text-[#575A5D] font-medium">Режим работы:</span>
                <div class="text-[#2B2E30]">
                  <div>Понедельник — пятница: с 09:00 до 18:00 (МСК)</div>
                  <div class="text-xs text-[#575A5D] mt-0.5">Суббота, воскресенье: выходные дни</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-6 bg-white border border-slate-200 overflow-hidden min-h-[340px] sm:min-h-[380px] relative">
          <iframe
            src="https://yandex.ru/map-widget/v1/?ll=37.598185%2C55.759081&z=17&pt=37.598185%2C55.759081,pm2blm"
            class="w-full h-full border-0 absolute inset-0"
            frameborder="0"
            allowfullscreen="true"
            title="Офис компании РАДИОМА — Москва, ул. Малая Бронная, д. 2, стр. 1"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const phone = '+7 (495) 725-6006'
const phoneRaw = '+74957256006'
const fax = '(495) 725-60-08'
const email = 'office@radioma.ru'
</script>
