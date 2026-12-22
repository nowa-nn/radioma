<template>
  <div class="min-h-screen antialiased flex flex-col relative bg-[#F1F3F5] text-[#2B2E30] prism-font-active">
    <StudioHeader
      :variant="4"
      :overlay-hero="false"
      :hero-dark="false"
      :shop-enabled="!prodMode"
      :prod-mode="prodMode"
    />

    <main class="flex-grow pb-16 pt-8 sm:pt-12">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Хлебные крошки -->
        <nav class="flex items-center gap-2 text-xs text-[#575A5D] mb-6 flex-wrap">
          <router-link :to="prodMode ? '/' : '/studio'" class="hover:text-[#0093CB] transition-colors">Главная</router-link>
          <span>/</span>
          <router-link :to="{ path: prodMode ? '/' : '/studio', hash: '#news' }" class="hover:text-[#0093CB] transition-colors">Новости</router-link>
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
              :to="{ path: prodMode ? '/' : '/studio', hash: '#news' }"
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

    <StudioFooter :shop-enabled="!prodMode" :prod-mode="prodMode" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import StudioHeader from '../components/studio/StudioHeader.vue'
import StudioFooter from '../components/studio/StudioFooter.vue'
import newsData from '../data/news.json'

defineProps({
  prodMode: {
    type: Boolean,
    default: false
  }
})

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
