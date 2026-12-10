<template>
  <!-- Полноширинная светло-серая плашка #F3F3F4 для четкого отделения секции новостей от белого блока направлений -->
  <section id="news" class="w-full bg-[#F3F3F4] py-14 sm:py-20 scroll-mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="mb-8 sm:mb-10">
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2B2E30] tracking-tight leading-tight">
          Новости <span class="text-[#0093CB]">компании</span>
        </h2>
        <p class="text-sm sm:text-base text-[#575A5D] mt-2 max-w-2xl">
          Хроника событий, сертификация оборудования и реализация проектов предприятия
        </p>
      </div>

      <!-- Белые горизонтальные строки-плашки с четким синим боковым акцентом -->
      <div class="w-full space-y-4">
        <article
          v-for="item in visibleNews"
          :key="item.id"
          class="bg-white border-l-4 border-[#0093CB] p-5 sm:p-6 transition-colors hover:bg-slate-50/70 w-full"
        >
          <div class="text-xs font-semibold text-[#575A5D] mb-1">
            {{ item.date }}
          </div>

          <h3 class="text-base sm:text-lg font-bold text-[#2B2E30] leading-snug">
            <router-link :to="`/news/${item.id}`" class="hover:text-[#0093CB] transition-colors">
              {{ item.title }}
            </router-link>
          </h3>

          <div class="hidden sm:block mt-1.5 text-xs sm:text-sm text-[#575A5D] leading-relaxed">
            <span v-if="item.textPreview">{{ item.textPreview }}</span>
            <router-link
              :to="`/news/${item.id}`"
              class="text-[#0093CB] hover:text-[#007EAF] font-semibold ml-2 whitespace-nowrap transition-colors inline-block"
            >
              Читать полностью
            </router-link>
          </div>

          <div class="sm:hidden">
            <p v-if="item.textPreview" class="text-xs text-[#575A5D] mt-2 line-clamp-2 leading-relaxed">
              {{ item.textPreview }}
            </p>
            <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end">
              <router-link
                :to="`/news/${item.id}`"
                class="text-xs font-semibold text-[#0093CB] hover:text-[#007EAF] transition-colors"
              >
                Читать полностью
              </router-link>
            </div>
          </div>
        </article>
      </div>

      <div v-if="newsList.length > 3" class="mt-6 pt-2">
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

const newsList = ref(newsData)
const showAll = ref(false)

const visibleNews = computed(() => {
  return showAll.value ? newsList.value : newsList.value.slice(0, 3)
})
</script>
