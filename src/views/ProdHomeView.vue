<template>
  <div class="min-h-screen antialiased flex flex-col relative bg-[#07101C] prism-font-active">
    <!-- Хедер H4 (без интерфейса интернет-магазина, нахлестом поверх S1) -->
    <StudioHeader
      :variant="4"
      :overlay-hero="true"
      :hero-dark="true"
      :shop-enabled="false"
      :prod-mode="true"
    />

    <!-- Основной контент (без блеклой панели конфигуратора и без магазина) -->
    <main class="flex-grow bg-[#07101C]">
      <StudioHero
        :variant="1"
        :header-variant="4"
        :show-new-year-slide="true"
        :prod-mode="true"
      />
      <StudioAbout section-bg-color="#D2D2D4" :is-dark="false" />
      <StudioDirections :prod-mode="true" />
      <StudioNews :prod-mode="true" />
      <StudioContacts section-bg-color="#D2D2D4" :is-dark="false" />
    </main>

    <StudioFooter :shop-enabled="false" :prod-mode="true" />
  </div>
</template>

<script setup>
import StudioHeader from '../components/studio/StudioHeader.vue'
import StudioHero from '../components/studio/StudioHero.vue'
import StudioDirections from '../components/studio/StudioDirections.vue'
import StudioAbout from '../components/studio/StudioAbout.vue'
import StudioNews from '../components/studio/StudioNews.vue'
import StudioContacts from '../components/studio/StudioContacts.vue'
import StudioFooter from '../components/studio/StudioFooter.vue'
</script>

<style scoped>
.prism-font-active,
.prism-font-active * {
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  text-rendering: geometricprecision;
  -webkit-font-smoothing: antialiased;
}

.prism-font-active :deep(.futura-heading),
.prism-font-active :deep(.futura-heading *) {
  font-family: 'Futura LT', 'Futura PT', 'Jost', 'Futura', 'Helvetica Neue', Arial, sans-serif !important;
  font-weight: 700;
}

.prism-font-active :deep(.futura-subtitle),
.prism-font-active :deep(.futura-subtitle *) {
  font-family: 'Futura LT', 'Futura PT', 'Jost', 'Futura', 'Helvetica Neue', Arial, sans-serif !important;
  font-weight: 400;
}
</style>
