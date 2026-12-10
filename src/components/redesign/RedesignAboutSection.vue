<template>
  <!-- Чистый белый фон секции «О компании» -->
  <section id="about" class="w-full bg-white py-14 sm:py-20 scroll-mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="mb-8 sm:mb-10">
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2B2E30] tracking-tight leading-tight">
          О <span class="text-[#0093CB]">компании</span>
        </h2>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div ref="textBlockRef" class="lg:col-span-8 space-y-5 text-sm sm:text-base text-[#2B2E30] leading-relaxed">
          <p>
            <strong>Компания РАДИОМА</strong> с момента своего основания в <strong>1995 году</strong> специализируется на комплексных поставках, проектировании, оснащении и сервисном обслуживании аппаратуры радиосвязи и навигационного оборудования для морского и речного флота, береговой инфраструктуры и ведомственных сетей связи. За историю предприятия с 1995 года действовало несколько юридических лиц, однако РАДИОМА всегда оставалась единой компанией с непрерывным инженерным опытом, собственными разработками и неизменными стандартами надежности.
          </p>

          <!-- Выделенный графитовый подраздел-плашка для визуальной структуризации ключевых фактов (TAIT style) -->
          <div class="bg-[#2B2E30] text-white p-5 sm:p-6 border-l-4 border-[#0093CB]">
            <p class="text-sm sm:text-base leading-relaxed text-slate-100">
              За все время успешной реализации проектов с 1995 года группа компаний РАДИОМА спроектировала, реализовала и технически сопроводила сотни системных разработок с самой широкой географией внедрения — от Калининграда до побережья Камчатки, от Арктики до акватории Черного и Каспийского морей.
            </p>
          </div>

          <p>
            Компания РАДИОМА является признанным изготовителем радио- и навигационного оборудования (Свидетельство о признании Российского Морского Регистра Судоходства), поставляя проверенную аппаратуру под зарегистрированными торговыми марками <strong>«РАДИОМА»</strong> и <strong>«САНТЕЙ МОБАЙЛ»</strong> с обеспечением пусконаладочных работ, гарантийного и сервисного сопровождения.
          </p>
        </div>

        <div class="lg:col-span-4 flex items-center justify-center lg:justify-end w-full">
          <a
            :href="`${baseUrl}certificate-aquatoria.pdf`"
            target="_blank"
            rel="noopener noreferrer"
            title="Открыть свидетельство об одобрении типа аппаратуры «АКВАТОРИЯ 0.3» (PDF)"
            class="block transition-opacity hover:opacity-95"
          >
            <img
              :src="`${baseUrl}certificate-aquatoria.jpg`"
              alt="Свидетельство об одобрении типа аппаратуры АКВАТОРИЯ 0.3 (Росморречфлот, № SB-12/1-3319-2024)"
              width="1250"
              height="1768"
              :style="isDesktop && textHeight ? { height: `${textHeight}px` } : {}"
              class="w-auto aspect-[1250/1768] object-contain max-h-[380px] lg:max-h-none mx-auto lg:mx-0 border border-slate-200"
            />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const baseUrl = import.meta.env.BASE_URL
const textBlockRef = ref(null)
const textHeight = ref(0)
const isDesktop = ref(false)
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

onMounted(() => {
  updateHeight()
  if (window.ResizeObserver && textBlockRef.value) {
    resizeObserver = new ResizeObserver(() => {
      updateHeight()
    })
    resizeObserver.observe(textBlockRef.value)
  }
  window.addEventListener('resize', updateHeight)
})

onUnmounted(() => {
  if (resizeObserver) {
    resizeObserver.disconnect()
  }
  window.removeEventListener('resize', updateHeight)
})
</script>
