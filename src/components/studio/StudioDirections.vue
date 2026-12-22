<template>
  <section id="directions" class="w-full bg-white py-12 sm:py-16 scroll-mt-20">
    <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
      <div class="flex items-center justify-between gap-4 mb-6 sm:mb-7">
        <h2 class="futura-heading text-2xl sm:text-[30px] font-bold text-[#2B2E30] tracking-[-0.015em]">
          <span v-if="!prodMode" class="inline-block w-[6px] h-[6px] sm:w-[8px] sm:h-[8px] lg:w-[10px] lg:h-[10px] rounded-full bg-[#0093CB] align-middle mr-2.5 sm:mr-3 -translate-y-[0.06em]" aria-hidden="true"></span>Направления деятельности
        </h2>
      </div>

      <!-- Карточки направлений в едином стиле с блоком «Каталог оборудования» -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <router-link
          v-for="item in items"
          :key="item.id"
          :to="`${prodMode ? '' : '/studio'}/directions/${item.id}`"
          class="group bg-white border border-slate-200/80 hover:border-[#0093CB] rounded-md p-5 flex flex-col justify-between transition-colors duration-150"
        >
          <div>
            <!-- Залитые цветом (solid) качественные технические иконки без контурной обводки -->
            <div class="text-[#0093CB] mb-3.5">
              <component :is="item.icon" class="w-9 h-9" />
            </div>

            <h3 class="text-sm sm:text-[15px] font-bold text-[#2B2E30] group-hover:text-[#0093CB] leading-snug transition-colors">
              {{ item.title }}
            </h3>

            <p class="text-xs sm:text-[13px] text-[#575A5D] leading-relaxed mt-2">
              {{ item.description }}
            </p>
          </div>

          <div class="pt-3.5 mt-4 border-t border-slate-100 text-xs font-semibold text-[#0093CB] group-hover:text-[#007EAF] transition-colors">
            <span>Подробнее</span>
          </div>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { h } from 'vue'

defineProps({
  prodMode: {
    type: Boolean,
    default: false
  }
})

// 1. ГМССБ — залитая антенна с радиоволнами (без фонового кружка)
const IconGmssb = () => h('svg', { viewBox: '0 0 24 24', fill: 'currentColor' }, [
  h('path', { d: 'M5.64 5.64a9 9 0 0 0 0 12.72l2.12-2.12a6 6 0 0 1 0-8.48L5.64 5.64Zm12.72 0-2.12 2.12a6 6 0 0 1 0 8.48l2.12 2.12a9 9 0 0 0 0-12.72ZM12 8a4 4 0 0 0-1 7.87V21h2v-5.13A4 4 0 0 0 12 8Z' })
])

// 2. СУДС — АИС — залитый радарный дисплей с сектором и отметкой цели
const IconSudsAis = () => h('svg', { viewBox: '0 0 24 24', fill: 'currentColor' }, [
  h('path', { d: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8v8l5.66 5.66C16.21 19.11 14.21 20 12 20Z' }),
  h('circle', { cx: '15.5', cy: '8.5', r: '1.8' })
])

// 3. Радиостанции — залитая портативная/судовая радиостанция с вырезами экрана и динамика
const IconMarineRadio = () => h('svg', { viewBox: '0 0 24 24', fill: 'currentColor' }, [
  h('path', { d: 'M15 2a1 1 0 0 0-1 1v4H8.5A2.5 2.5 0 0 0 6 9.5v10A2.5 2.5 0 0 0 8.5 22h7a2.5 2.5 0 0 0 2.5-2.5v-10A2.5 2.5 0 0 0 16 7.05V3a1 1 0 0 0-1-1ZM9 10h6v3.5H9V10Zm1.5 5.5h3v1.5h-3v-1.5Zm0 2.75h3v1.5h-3v-1.5Z' })
])

// 4. Транкинговая радиосвязь — залитая вышка связи с плотными радиоволнами
const IconTrunking = () => h('svg', { viewBox: '0 0 24 24', fill: 'currentColor' }, [
  h('path', { d: 'M12 7a2 2 0 0 0-1.15 3.63L7.5 21h2.2l1.05-3.5h2.5L14.3 21h2.2l-3.35-10.37A2 2 0 0 0 12 7Zm-.7 8.5.7-2.4.7 2.4h-1.4Z' }),
  h('path', { d: 'M7.76 4.76 6.34 3.34a8 8 0 0 0 0 11.32l1.42-1.42a6 6 0 0 1 0-8.48Zm8.48 0a6 6 0 0 1 0 8.48l1.42 1.42a8 8 0 0 0 0-11.32l-1.42 1.42Z' })
])

// 5. Навигация и мониторинг — залитый маркер телематики и маршрута
const IconMonitoring = () => h('svg', { viewBox: '0 0 24 24', fill: 'currentColor' }, [
  h('path', { d: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z' }),
  h('rect', { x: '4', y: '20', width: '16', height: '2', rx: '1' })
])

// 6. Радиоцентры — залитое здание узла связи с мачтой и окнами
const IconRadiocenters = () => h('svg', { viewBox: '0 0 24 24', fill: 'currentColor' }, [
  h('path', { d: 'M13 5.1V2h-2v3.1L4 8.5V20H2v2h20v-2h-2V8.5l-7-3.4ZM10 17H8v-2h2v2Zm0-4H8v-2h2v2Zm6 4h-2v-2h2v2Zm0-4h-2v-2h2v2Z' })
])

// 7. Антенны — залитая мачтовая антенная система
const IconAntennas = () => h('svg', { viewBox: '0 0 24 24', fill: 'currentColor' }, [
  h('path', { d: 'M12 2a1.5 1.5 0 0 0-1.5 1.5v2.05L6.3 3.45 5.4 5.2l5.1 2.55V11H7v2h3.5v3H8v2h2.5v4h3v-4H16v-2h-2.5v-3H17v-2h-3.5V7.75l5.1-2.55-.9-1.75-4.2 2.1V3.5A1.5 1.5 0 0 0 12 2Z' })
])

// 8. Сервисное обслуживание и ремонт — ровная симметричная залитая шестеренка
const IconMaintenance = () => h('svg', { viewBox: '0 0 24 24', fill: 'currentColor' }, [
  h('path', {
    fillRule: 'evenodd',
    clipRule: 'evenodd',
    d: 'M10.5 2h3l.6 2.52a7.5 7.5 0 0 1 1.94.8l2.22-1.36 2.12 2.12-1.36 2.22c.34.61.61 1.26.8 1.94L22 10.5v3l-2.52.6a7.5 7.5 0 0 1-.8 1.94l1.36 2.22-2.12 2.12-2.22-1.36a7.5 7.5 0 0 1-1.94.8L13.5 22h-3l-.6-2.52a7.5 7.5 0 0 1-1.94-.8l-2.22 1.36-2.12-2.12 1.36-2.22a7.5 7.5 0 0 1-.8-1.94L2 13.5v-3l2.52-.6a7.5 7.5 0 0 1 .8-1.94L3.96 5.74 6.08 3.62l2.22 1.36a7.5 7.5 0 0 1 1.94-.8L10.5 2ZM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z'
  })
])

const items = [
  {
    id: 'gmssb',
    title: 'Системы глобальной морской связи при бедствии (ГМССБ)',
    description: 'Береговые и судовые комплексы районов А1–А3, радиобуи и ответчики.',
    icon: IconGmssb
  },
  {
    id: 'suds-ais',
    title: 'Оборудование систем управления судов (СУДС — АИС)',
    description: 'Береговые станции АИС, лоцманские комплексы и диспетчерские системы.',
    icon: IconSudsAis
  },
  {
    id: 'marine-radio',
    title: 'Радиостанции для оснащения судов',
    description: 'Стационарные, судовые и носимые УКВ/КВ радиостанции с одобрением РМРС и РКО.',
    icon: IconMarineRadio
  },
  {
    id: 'trunking',
    title: 'Системы подвижной радиосвязи (PMR/LMR)',
    description: 'Транкинговые сети, технологии PoC, базовая инфраструктура и терминалы.',
    icon: IconTrunking
  },
  {
    id: 'monitoring',
    title: 'Навигация и мониторинг транспорта',
    description: 'Бортовые терминалы ГЛОНАСС/GPS и системы диспетчерского контроля.',
    icon: IconMonitoring
  },
  {
    id: 'radiocenters',
    title: 'Проектирование и строительство радиоцентров',
    description: 'Возведение береговых радиоцентров и ведомственных узлов связи под ключ.',
    icon: IconRadiocenters
  },
  {
    id: 'antennas',
    title: 'Антенны и антенные системы',
    description: 'Судовые и стационарные антенны, фидерные тракты, грозоразрядники и коммутаторы.',
    icon: IconAntennas
  },
  {
    id: 'maintenance',
    title: 'Сервисное обслуживание и ремонт',
    description: 'Регламентное ТО, диагностика и освидетельствование техники в лаборатории.',
    icon: IconMaintenance
  }
]
</script>
