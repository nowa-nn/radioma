<template>
  <!-- Чистый белый фон секции для максимальной контрастности типографики и серых/синих плашек (TAIT style) -->
  <section id="directions" class="w-full bg-white py-14 sm:py-20 scroll-mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Заголовок раздела: игра масштабом и цветом на белом фоне, без кикеров и нумерации -->
      <div class="mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2B2E30] tracking-tight leading-tight">
            Направления <span class="text-[#0093CB]">деятельности</span>
          </h2>
          <p class="text-sm sm:text-base text-[#575A5D] mt-2.5 max-w-2xl leading-relaxed">
            Ведомственные и судовые системы связи, навигации и безопасности мореплавания
          </p>
        </div>
      </div>

      <!-- Сетка карточек без шаблонных иконок: серые плашки #F3F3F4 с четкой верхней акцентной полосой -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        <article
          v-for="item in items"
          :key="item.id"
          class="group bg-[#F3F3F4] hover:bg-[#EAECEF] border-t-[3px] border-[#575A5D] hover:border-[#0093CB] p-6 flex flex-col justify-between transition-colors duration-150"
        >
          <div>
            <!-- Крупная типографика заголовка без иконок, с акцентом ключевого термина -->
            <h3 class="text-base sm:text-[17px] font-bold text-[#2B2E30] leading-snug [text-wrap:balance]">
              <router-link
                :to="`/redesign/directions/${item.id}`"
                class="group-hover:text-[#0093CB] transition-colors duration-150"
              >
                {{ item.titlePrefix }}<span v-if="item.titleAccent" class="text-[#0093CB]">{{ item.titleAccent }}</span>{{ item.titleSuffix }}
              </router-link>
            </h3>

            <!-- Краткое описание назначения и номенклатуры -->
            <p class="text-xs sm:text-sm text-[#575A5D] leading-relaxed mt-3">
              {{ item.description }}
            </p>
          </div>

          <!-- Ссылка перехода -->
          <div class="pt-4 mt-6 border-t border-slate-300/70">
            <router-link
              :to="`/redesign/directions/${item.id}`"
              class="inline-flex items-center gap-1.5 text-xs font-bold text-[#0093CB] hover:text-[#007EAF] transition-colors"
            >
              <span>Подробнее</span>
              <span>→</span>
            </router-link>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const items = [
  {
    id: 'gmssb',
    titlePrefix: 'Системы глобальной морской связи при бедствии для обеспечения безопасности мореплавания ',
    titleAccent: '(ГМССБ)',
    titleSuffix: '',
    description: 'Береговые и судовые комплексы радиосвязи морских районов А1, А2 и А3, аварийные радиобуи, радиолокационные ответчики и оборудование ИБМ.'
  },
  {
    id: 'suds-ais',
    titlePrefix: 'Оборудование систем управления судов ',
    titleAccent: '(СУДС\u00A0-\u00A0АИС)',
    titleSuffix: '',
    description: 'Береговые базовые станции АИС, лоцманские комплексы, приемоиндикаторы и диспетчерские системы координации движения судов на фарватерах и в портах.'
  },
  {
    id: 'marine-radio',
    titlePrefix: 'Радиостанции ',
    titleAccent: 'для оснащения судов',
    titleSuffix: '',
    description: 'Стационарные, судовые и портативные радиостанции УКВ и КВ диапазонов «РАДИОМА» и «САНТЕЙ МОБАЙЛ» с типовым одобрением РМРС и РКО.'
  },
  {
    id: 'trunking',
    titlePrefix: 'Профессиональные системы и оборудование подвижной радиосвязи ',
    titleAccent: '(PMR/LMR)',
    titleSuffix: '',
    description: 'Системы транкинговой радиосвязи, оборудование и технологии PoC, базовая инфраструктура и абонентские терминалы.'
  },
  {
    id: 'monitoring',
    titlePrefix: 'Системы и оборудование ',
    titleAccent: 'навигации и мониторинга',
    titleSuffix: ' транспортных средств',
    description: 'Бортовые телематические терминалы ГЛОНАСС/GPS, контроллеры расхода топлива и комплексы автоматизированного диспетчерского контроля транспорта.'
  },
  {
    id: 'radiocenters',
    titlePrefix: 'Проектирование и строительство ',
    titleAccent: 'радиоцентров',
    titleSuffix: '',
    description: 'Проектно-изыскательские, строительно-монтажные и пусконаладочные работы по возведению береговых радиоцентров и ведомственных узлов связи под ключ.'
  },
  {
    id: 'antennas',
    titlePrefix: 'Антенны и ',
    titleAccent: 'антенные системы',
    titleSuffix: '',
    description: 'Судовые и стационарные антенны УКВ, КВ, СВ/ДВ диапазонов, антенно-фидерные тракты, грозоразрядники, делители мощности и коммутаторы.'
  },
  {
    id: 'maintenance',
    titlePrefix: 'Сервисное обслуживание ',
    titleAccent: 'и ремонт',
    titleSuffix: '',
    description: 'Регламентное ТО, ремонт, диагностика параметров и периодическое техническое освидетельствование оборудования связи и навигации в сертифицированной лаборатории.'
  }
]
</script>
