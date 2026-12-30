<template>
  <section id="about" class="w-full py-12 sm:py-16 scroll-mt-20 transition-colors duration-200" :style="{ backgroundColor: sectionBgColor }">
    <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
      <div class="mb-6 sm:mb-7 flex items-center justify-between gap-4">
        <h2 class="futura-heading text-2xl sm:text-[30px] font-bold tracking-[-0.015em] transition-colors flex items-center gap-2.5 sm:gap-3" :class="isDark ? 'text-white' : 'text-[#2B2E30]'">
          <img v-if="!prodMode" :src="`${baseUrl}images/radioma-dot.png`" alt="" aria-hidden="true" class="w-[18px] h-[18px] sm:w-[24px] sm:h-[24px] lg:w-[30px] lg:h-[30px] object-contain flex-shrink-0" />
          <span>{{ aboutLang === 'en' ? 'About the Company' : 'О компании' }}</span>
        </h2>

        <!-- Переключатель языка блока «О компании» (без белой подложки, прямо на фоне блока) -->
        <div class="inline-flex items-center gap-1 text-xs font-semibold flex-shrink-0" role="group" aria-label="Язык раздела О компании">
          <button
            type="button"
            class="px-2.5 py-1 rounded-[3px] transition-colors cursor-pointer"
            :class="aboutLang === 'ru' ? 'bg-[#0093CB] text-white' : 'text-[#575A5D] hover:text-[#2B2E30]'"
            @click="aboutLang = 'ru'"
          >
            RU
          </button>
          <button
            type="button"
            class="px-2.5 py-1 rounded-[3px] transition-colors cursor-pointer"
            :class="aboutLang === 'en' ? 'bg-[#0093CB] text-white' : 'text-[#575A5D] hover:text-[#2B2E30]'"
            @click="aboutLang = 'en'"
          >
            EN
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <!-- Левая колонка: текст о компании -->
        <div
          ref="textBlockRef"
          class="lg:col-span-8 space-y-4 text-sm sm:text-[15px] leading-relaxed transition-colors"
          :class="isDark ? 'text-slate-200' : 'text-[#2B2E30]'"
        >
          <template v-if="aboutLang === 'en'">
            <p>
              Since its founding in 1995, RADIOMA has specialized in the comprehensive supply, design, outfitting, and maintenance of radio communication and navigation equipment for maritime and river fleets, shore-based infrastructure, and departmental communication networks. RADIOMA, being a high‑tech company with proven competencies and engineering experience, and maintaining consistent standards of reliability for the product it develops and manufactures, is actively developing its R&amp;D, service, and individual work with corporate customers.
            </p>
            <p>
              Since 1995, RADIOMA has successfully implemented hundreds of system developments across a wide range of geographical areas — from Kaliningrad to the coast of Kamchatka, from the Arctic to the waters of the Black and Caspian Seas.
            </p>
            <p>
              RADIOMA is a recognized manufacturer of radio and navigation equipment (Certificate of Recognition from the Russian Maritime Register of Shipping), supplying proven equipment under the registered trademarks “RADIOMA” and “SANTEY MOBILE,” along with commissioning services, warranty, and service support.
            </p>
          </template>
          <template v-else>
            <p>
              <strong>Компания РАДИОМА</strong> с момента своего основания в <strong>1995 году</strong> специализируется на комплексных поставках, проектировании, оснащении и сервисном обслуживании аппаратуры радиосвязи и навигационного оборудования для морского и речного флота, береговой инфраструктуры и ведомственных сетей связи. РАДИОМА, являясь высокотехнологичной компанией с подтвержденными компетенциями и инженерным опытом, неизменными стандартами надежности разрабатываемой и производимой техники, активно развивает направление R&amp;D, сервис и индивидуальную работу с корпоративными заказчиками.
            </p>
            <p>
              За все время успешной реализации проектов с 1995 года, компания РАДИОМА спроектировала, реализовала и технически сопроводила сотни системных разработок с самой широкой географией внедрения – от Калининграда до побережья Камчатки, от Арктики до акватории Черного и Каспийского моря.
            </p>
            <p>
              Компания РАДИОМА является признанным изготовителем радио- и навигационного оборудования (Свидетельство о признании Российского Морского Регистра Судоходства), поставляя проверенную аппаратуру под зарегистрированными торговыми марками <strong>«РАДИОМА»</strong> и <strong>«САНТЕЙ МОБАЙЛ»</strong> с проведением пусконаладочных работ, гарантийного и сервисного сопровождения.
            </p>
          </template>
        </div>

        <!-- Правая колонка: кликабельный сертификат с просмотром и зумом -->
        <div class="lg:col-span-4 flex items-center justify-center lg:justify-end w-full">
          <button
            type="button"
            class="group relative block cursor-zoom-in focus:outline-none"
            title="Нажмите для подробного просмотра и увеличения"
            @click="openViewer"
          >
            <img
              :src="`${baseUrl}certificate-aquatoria.png`"
              alt="Свидетельство об одобрении типа аппаратуры АКВАТОРИЯ 0.3 (Росморречфлот, № SB-12/1-3319-2024)"
              width="1250"
              height="1768"
              :style="isDesktop && textHeight ? { height: `${textHeight}px` } : {}"
              class="w-auto aspect-[1250/1768] object-contain max-h-[380px] lg:max-h-none mx-auto lg:mx-0 bg-transparent"
            />
          </button>
        </div>
      </div>

      <!-- 4 карточки преимуществ из /commerce (залитые иконки без подложки) -->
      <div class="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <!-- 1. С 1995 года на рынке -->
        <div class="bg-white border border-slate-200/80 rounded-md p-4 sm:p-5 flex items-start gap-3.5">
          <svg class="w-7 h-7 text-[#0093CB] flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="8.5" r="5.5" />
            <path d="M8.5 14.3L7 22l5-2.6L17 22l-1.5-7.7a6.9 6.9 0 0 1-7 0z" />
          </svg>
          <div>
            <div class="text-sm font-bold text-[#2B2E30] leading-snug">{{ aboutLang === 'en' ? 'On the market since 1995' : 'С 1995 года на рынке' }}</div>
            <div class="text-xs text-[#575A5D] mt-1 leading-relaxed">
              {{ aboutLang === 'en' ? 'Over 30 years of experience and hundreds of installations from Kaliningrad to Kamchatka' : 'Более 30 лет опыта и сотни объектов от Калининграда до Камчатки' }}
            </div>
          </div>
        </div>

        <!-- 2. Признание РМРС и РКО -->
        <div class="bg-white border border-slate-200/80 rounded-md p-4 sm:p-5 flex items-start gap-3.5">
          <svg class="w-7 h-7 text-[#0093CB] flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2L4 5.2v6.1c0 5.1 3.4 9.7 8 10.7 4.6-1 8-5.6 8-10.7V5.2L12 2zm3.8 7.8a1 1 0 0 0-1.4-1.4L11 11.8l-1.4-1.4a1 1 0 1 0-1.4 1.4l2.1 2.1a1 1 0 0 0 1.4 0l4.1-4.1z" />
          </svg>
          <div>
            <div class="text-sm font-bold text-[#2B2E30] leading-snug">{{ aboutLang === 'en' ? 'RMRS & RKO Recognized' : 'Признание РМРС и РКО' }}</div>
            <div class="text-xs text-[#575A5D] mt-1 leading-relaxed">
              {{ aboutLang === 'en' ? 'Certified manufacturer of marine radio and navigation equipment' : 'Сертифицированный изготовитель судового радиооборудования' }}
            </div>
          </div>
        </div>

        <!-- 3. Собственные разработки -->
        <div class="bg-white border border-slate-200/80 rounded-md p-4 sm:p-5 flex items-start gap-3.5">
          <svg class="w-7 h-7 text-[#0093CB] flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="12" r="2.6" />
            <path d="M8.5 8.5a5 5 0 0 0 0 7 .9.9 0 0 1-1.3 1.3 6.8 6.8 0 0 1 0-9.6.9.9 0 0 1 1.3 1.3zm7 0a.9.9 0 0 1 1.3-1.3 6.8 6.8 0 0 1 0 9.6.9.9 0 0 1-1.3-1.3 5 5 0 0 0 0-7z" />
            <path d="M5.6 5.6a9 9 0 0 0 0 12.8.9.9 0 0 1-1.3 1.3 10.8 10.8 0 0 1 0-15.4.9.9 0 0 1 1.3 1.3zm12.8 0a.9.9 0 0 1 1.3-1.3 10.8 10.8 0 0 1 0 15.4.9.9 0 0 1-1.3-1.3 9 9 0 0 0 0-12.8z" />
          </svg>
          <div>
            <div class="text-sm font-bold text-[#2B2E30] leading-snug">{{ aboutLang === 'en' ? 'In-House R&D' : 'Собственные разработки' }}</div>
            <div class="text-xs text-[#575A5D] mt-1 leading-relaxed">
              {{ aboutLang === 'en' ? 'Trademarks “RADIOMA” & “SANTEY MOBILE”, “TRITON” and “AQUATORIA” systems' : 'Марки «РАДИОМА», «САНТЕЙ МОБАЙЛ», комплексы «ТРИТОН» и «АКВАТОРИЯ»' }}
            </div>
          </div>
        </div>

        <!-- 4. Полный цикл работ -->
        <div class="bg-white border border-slate-200/80 rounded-md p-4 sm:p-5 flex items-start gap-3.5">
          <svg class="w-7 h-7 text-[#0093CB] flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M21.7 6.3a5.5 5.5 0 0 1-7.4 7.4l-7.2 7.2a2.1 2.1 0 0 1-3-3l7.2-7.2a5.5 5.5 0 0 1 7.4-7.4l-2.9 2.9 2.8 2.8 3.1-2.7z" />
          </svg>
          <div>
            <div class="text-sm font-bold text-[#2B2E30] leading-snug">{{ aboutLang === 'en' ? 'Full-Cycle Delivery' : 'Полный цикл работ' }}</div>
            <div class="text-xs text-[#575A5D] mt-1 leading-relaxed">
              {{ aboutLang === 'en' ? 'Design, supply, installation, commissioning, and lifecycle service' : 'Проектирование, поставка, монтаж, пусконаладка и сервис' }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Модальное окно просмотра сертификата с функцией зума -->
    <teleport to="body">
      <div
        v-if="isViewerOpen"
        class="fixed inset-0 z-50 bg-slate-950/85 flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label="Просмотр сертификата"
        @click.self="closeViewer"
      >
        <!-- Верхняя панель управления зумом -->
        <div class="flex items-center justify-between px-4 sm:px-6 py-3 bg-slate-900/90 border-b border-white/10 text-white">
          <div class="text-xs sm:text-sm font-semibold truncate pr-4">
            Свидетельство об одобрении типа аппаратуры «АКВАТОРИЯ 0.3»
          </div>
          <div class="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              class="w-8 h-8 flex items-center justify-center rounded-sm bg-white/10 hover:bg-white/20 text-white text-base font-bold cursor-pointer"
              aria-label="Уменьшить"
              @click="zoomOut"
            >
              −
            </button>
            <button
              type="button"
              class="px-2.5 h-8 flex items-center justify-center rounded-sm bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer min-w-[52px]"
              title="Сбросить масштаб"
              @click="resetZoom"
            >
              {{ Math.round(zoom * 100) }}%
            </button>
            <button
              type="button"
              class="w-8 h-8 flex items-center justify-center rounded-sm bg-white/10 hover:bg-white/20 text-white text-base font-bold cursor-pointer"
              aria-label="Увеличить"
              @click="zoomIn"
            >
              +
            </button>
            <a
              :href="`${baseUrl}certificate-aquatoria.pdf`"
              target="_blank"
              rel="noopener noreferrer"
              class="hidden sm:inline-flex items-center px-3 h-8 rounded-sm bg-[#0093CB] hover:bg-[#007EAF] text-white text-xs font-semibold transition-colors ml-1"
            >
              PDF
            </a>
            <button
              type="button"
              class="w-8 h-8 flex items-center justify-center rounded-sm bg-white/10 hover:bg-white/25 text-white text-sm cursor-pointer ml-1"
              aria-label="Закрыть"
              @click="closeViewer"
            >
              ✕
            </button>
          </div>
        </div>

        <!-- Область просмотра с прокруткой при увеличении -->
        <div
          class="flex-1 overflow-auto flex items-center justify-center p-4 sm:p-8"
          @click.self="closeViewer"
          @wheel.ctrl.prevent="handleWheelZoom"
        >
          <img
            :src="`${baseUrl}certificate-aquatoria.png`"
            alt="Свидетельство об одобрении типа аппаратуры АКВАТОРИЯ 0.3"
            class="transition-transform duration-150 origin-center bg-white shadow-2xl select-none"
            :class="zoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'"
            :style="{
              maxHeight: zoom === 1 ? '82vh' : 'none',
              width: zoom === 1 ? 'auto' : `${Math.round(540 * zoom)}px`
            }"
            @click="toggleQuickZoom"
          />
        </div>
      </div>
    </teleport>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

defineProps({
  sectionBgColor: {
    type: String,
    default: '#FFFFFF'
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
const aboutLang = ref('ru')
const textBlockRef = ref(null)
const textHeight = ref(0)
const isDesktop = ref(false)
const isViewerOpen = ref(false)
const zoom = ref(1)
let resizeObserver = null

function updateHeight() {
  if (typeof window === 'undefined') return
  isDesktop.value = window.innerWidth >= 1024
  if (textBlockRef.value && isDesktop.value) {
    textHeight.value = textBlockRef.value.clientHeight
  } else {
    textHeight.value = 0
  }
}

function openViewer() {
  zoom.value = 1
  isViewerOpen.value = true
  document.body.style.overflow = 'hidden'
}

function closeViewer() {
  isViewerOpen.value = false
  document.body.style.overflow = ''
}

function zoomIn() {
  zoom.value = Math.min(2.5, +(zoom.value + 0.25).toFixed(2))
}

function zoomOut() {
  zoom.value = Math.max(0.75, +(zoom.value - 0.25).toFixed(2))
}

function resetZoom() {
  zoom.value = 1
}

function toggleQuickZoom() {
  zoom.value = zoom.value > 1 ? 1 : 1.75
}

function handleWheelZoom(e) {
  if (e.deltaY < 0) zoomIn()
  else zoomOut()
}

function onKeyDown(e) {
  if (e.key === 'Escape' && isViewerOpen.value) {
    closeViewer()
  }
}

onMounted(() => {
  updateHeight()
  if (window.ResizeObserver && textBlockRef.value) {
    resizeObserver = new ResizeObserver(() => updateHeight())
    resizeObserver.observe(textBlockRef.value)
  }
  window.addEventListener('resize', updateHeight)
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  if (resizeObserver) resizeObserver.disconnect()
  window.removeEventListener('resize', updateHeight)
  window.removeEventListener('keydown', onKeyDown)
  document.body.style.overflow = ''
})
</script>
