<template>
  <section id="news" class="w-full bg-white py-12 sm:py-16 scroll-mt-20">
    <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
      <div class="mb-6 sm:mb-7">
        <h2 class="futura-heading text-2xl sm:text-[30px] font-bold text-[#2B2E30] tracking-[-0.015em] flex items-center gap-2.5 sm:gap-3">
          <img v-if="!prodMode" :src="`${baseUrl}images/radioma-dot.png`" alt="" aria-hidden="true" class="w-[18px] h-[18px] sm:w-[24px] sm:h-[24px] lg:w-[30px] lg:h-[30px] object-contain flex-shrink-0" />
          <span>Новости</span>
        </h2>
      </div>

      <!-- Минималистичные карточки на всю ширину сетки -->
      <div class="w-full space-y-3.5">
        <article
          v-for="item in visibleNews"
          :key="item.id"
          class="bg-white border border-slate-200/80 hover:border-[#0093CB] rounded-md p-5 sm:p-6 transition-colors duration-150 w-full"
        >
          <div class="text-xs font-semibold text-[#575A5D] mb-1">
            {{ item.date }}
          </div>

          <h3 class="text-base sm:text-lg font-bold text-[#2B2E30] leading-snug">
            <router-link :to="`${prodMode ? '' : '/studio'}/news/${item.id}`" class="hover:text-[#0093CB] transition-colors">
              {{ item.title }}
            </router-link>
          </h3>

          <div class="hidden sm:flex items-baseline justify-between gap-6 mt-1.5">
            <p v-if="item.textPreview" class="text-xs sm:text-sm text-[#575A5D] leading-relaxed flex-1 min-w-0">
              {{ item.textPreview }}
            </p>
            <router-link
              :to="`${prodMode ? '' : '/studio'}/news/${item.id}`"
              class="text-xs sm:text-sm text-[#0093CB] hover:text-[#007EAF] font-semibold whitespace-nowrap flex-shrink-0 ml-auto transition-colors"
            >
              Читать полностью
            </router-link>
          </div>

          <div class="sm:hidden">
            <p v-if="item.textPreview" class="text-xs text-[#575A5D] mt-2 line-clamp-2 leading-relaxed">
              {{ item.textPreview }}
            </p>
            <div class="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-end">
              <router-link
                :to="`${prodMode ? '' : '/studio'}/news/${item.id}`"
                class="text-xs font-semibold text-[#0093CB] hover:text-[#007EAF] transition-colors"
              >
                Читать полностью
              </router-link>
            </div>
          </div>
        </article>
      </div>

      <div v-if="newsList.length > 3" class="mt-6">
        <button
          type="button"
          class="text-xs sm:text-sm font-semibold text-[#0093CB] hover:text-[#007EAF] transition-colors cursor-pointer underline-offset-4 hover:underline focus:outline-none"
          @click="showAll = !showAll"
        >
          {{ showAll ? 'Свернуть новости' : 'Показать больше новостей' }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import newsData from '../../data/news.json'

const baseUrl = import.meta.env.BASE_URL

defineProps({
  prodMode: {
    type: Boolean,
    default: false
  }
})

const newsList = ref(newsData)
const showAll = ref(false)

const visibleNews = computed(() => {
  return showAll.value ? newsList.value : newsList.value.slice(0, 3)
})
</script>
