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

    <main class="flex-grow bg-[#07101C]">
      <StudioHero
        :variant="1"
        :header-variant="4"
        :show-new-year-slide="true"
        :ny-no-overlay="nyNoOverlay"
        :prod-mode="true"
      />
      <StudioDirections :prod-mode="true" />
      <StudioAbout section-bg-color="#FFFFFF" :is-dark="false" :prod-mode="true" />
      <StudioNews :prod-mode="true" />
      <StudioContacts section-bg-color="#FFFFFF" :is-dark="false" :prod-mode="true" />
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
import { useStudioTheme } from '../composables/useStudioTheme.js'

const { nyNoOverlay } = useStudioTheme()
</script>

<style scoped>
.prism-font-active,
.prism-font-active * {
  text-rendering: geometricprecision;
  -webkit-font-smoothing: antialiased;
}
</style>
