<template>
  <div class="min-h-screen antialiased flex flex-col relative bg-[#F1F3F5] text-[#2B2E30] prism-font-active">
    <StudioHeader
      :variant="headerVariant"
      :h3-top-color="h3TopColor"
      :overlay-hero="false"
      :hero-dark="false"
    />

    <!-- Блеклый переключатель вариантов хедера -->
    <div class="fixed right-2 sm:right-3 top-32 sm:top-[28%] z-20 flex flex-col items-end gap-1.5 select-none">
      <div
        v-if="headerVariant === 3"
        class="hidden md:flex items-center gap-2 text-[10px] opacity-55 hover:opacity-100 transition-opacity duration-200 px-2 py-1 rounded bg-black/35 text-white/95"
      >
        <label class="inline-flex items-center gap-1 cursor-pointer">
          <input type="checkbox" :checked="h3TopColor === 'blue'" class="w-3 h-3 accent-[#0093CB]" @change="h3TopColor = 'blue'" />
          <span>Голубой</span>
        </label>
        <label class="inline-flex items-center gap-1 cursor-pointer">
          <input type="checkbox" :checked="h3TopColor === 'white'" class="w-3 h-3 accent-[#0093CB]" @change="h3TopColor = 'white'" />
          <span>Белый</span>
        </label>
      </div>
      <div
        class="flex items-center gap-1 text-[11px] opacity-40 hover:opacity-100 transition-opacity duration-200 px-1.5 py-0.5 rounded bg-black/30 text-white/90"
        :title="`Вариант хедера: H${headerVariant}`"
      >
        <span class="text-[10px] tracking-tight opacity-80 mr-0.5">H{{ headerVariant }}</span>
        <button type="button" class="px-1 hover:text-[#7FD3F5] cursor-pointer leading-none" aria-label="Предыдущий вариант хедера" @click="prevHeader">‹</button>
        <button type="button" class="px-1 hover:text-[#7FD3F5] cursor-pointer leading-none" aria-label="Следующий вариант хедера" @click="nextHeader">›</button>
      </div>
    </div>

    <main class="flex-grow pb-16" :class="headerVariant === 6 ? 'pt-24 sm:pt-28' : 'pt-8 sm:pt-12'">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Хлебные крошки -->
        <nav class="flex items-center gap-2 text-xs text-[#575A5D] mb-6 flex-wrap">
          <router-link to="/studio" class="hover:text-[#0093CB] transition-colors">Главная</router-link>
          <span>/</span>
          <router-link :to="{ path: '/studio', hash: '#news' }" class="hover:text-[#0093CB] transition-colors">Новости</router-link>
          <span>/</span>
          <span class="text-[#2B2E30] font-medium truncate max-w-xs sm:max-w-md">
            {{ article ? article.title : 'Загрузка...' }}
          </span>
        </nav>

        <!-- Статья новости -->
        <article v-if="article" class="bg-white border border-slate-200/80 rounded-md overflow-hidden">
          <div class="p-6 sm:p-10 border-b border-slate-100">
            <time class="text-xs sm:text-sm font-semibold text-[#575A5D] block mb-2">
              {{ article.date }}
            </time>
            <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2B2E30] tracking-[-0.025em] leading-tight">
              {{ article.title }}
            </h1>
          </div>

          <div class="p-6 sm:p-10 text-sm sm:text-base text-[#2B2E30] leading-relaxed studio-news-content">
            <div v-html="formattedHtml"></div>
          </div>

          <div class="p-6 sm:px-10 py-5 bg-[#F8F9FA] border-t border-slate-200/80 flex items-center justify-between flex-wrap gap-4">
            <router-link
              :to="{ path: '/studio', hash: '#news' }"
              class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0093CB] hover:text-[#007EAF] transition-colors"
            >
              <span>←</span>
              <span>Ко всем новостям</span>
            </router-link>
            <span class="text-xs text-[#575A5D]">
              Архив публикаций ООО «Радиома»
            </span>
          </div>
        </article>

        <!-- 404 -->
        <div v-else class="bg-white border border-slate-200/80 rounded-md p-10 text-center space-y-4">
          <h2 class="text-xl font-bold text-[#2B2E30]">Новость не найдена</h2>
          <p class="text-sm text-[#575A5D] max-w-md mx-auto">
            Запрошенная публикация не найдена или была перемещена в архив.
          </p>
          <div class="pt-2">
            <router-link
              :to="{ path: '/studio', hash: '#news' }"
              class="inline-block bg-[#0093CB] hover:bg-[#007EAF] text-white text-xs font-semibold px-5 py-2.5 rounded-sm transition-colors"
            >
              Вернуться к новостям
            </router-link>
          </div>
        </div>
      </div>
    </main>

    <StudioFooter />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import StudioHeader from '../components/studio/StudioHeader.vue'
import StudioFooter from '../components/studio/StudioFooter.vue'
import newsData from '../data/news.json'

const route = useRoute()
const baseUrl = import.meta.env.BASE_URL
const headerVariant = ref(4)
const h3TopColor = ref('blue')

function nextHeader() {
  headerVariant.value = (headerVariant.value % 6) + 1
}

function prevHeader() {
  headerVariant.value = ((headerVariant.value - 2 + 6) % 6) + 1
}

const articleId = computed(() => Number(route.params.id))
const article = computed(() => newsData.find((item) => item.id === articleId.value) || null)
const formattedHtml = computed(() => {
  if (!article.value) return ''
  return article.value.cleanHtml.replace(/\/images\/news\//g, `${baseUrl}images/news/`)
})
</script>

<style scoped>
.prism-font-active,
.prism-font-active * {
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif !important;
  text-rendering: geometricprecision;
  -webkit-font-smoothing: antialiased;
}
</style>

<style>
.studio-news-content p {
  margin-bottom: 1rem;
  line-height: 1.68;
}
.studio-news-content strong {
  color: #171719;
}
.studio-news-content ul {
  list-style-type: disc;
  padding-left: 1.5rem;
  margin-bottom: 1rem;
}
.studio-news-content img {
  display: block;
  max-width: 100%;
  height: auto;
  margin-top: 1.5rem;
  margin-bottom: 1.5rem;
  border-radius: 0.25rem;
  border: 1px solid #e2e8f0;
}
</style>
