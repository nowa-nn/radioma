<template>
  <div class="min-h-screen antialiased flex flex-col relative bg-[#07101C] prism-font-active">
    <!-- Хедер H4 (магазин управляется из панели редактора) -->
    <StudioHeader
      :variant="4"
      :overlay-hero="true"
      :hero-dark="true"
      :shop-enabled="shopEnabled"
    />

    <main class="flex-grow bg-[#07101C]">
      <StudioHero
        :variant="1"
        :header-variant="4"
        :show-new-year-slide="true"
        :ny-no-overlay="nyNoOverlay"
      />
      <StudioCatalog v-if="shopEnabled" :variant="1" :section-bg-color="activeSectionBg" :is-dark="false" />
      <template v-if="!shopEnabled && aboutFirst">
        <StudioAbout :section-bg-color="activeSectionBg" :is-dark="false" />
        <StudioDirections />
      </template>
      <template v-else>
        <StudioDirections />
        <StudioAbout :section-bg-color="shopEnabled ? '#FFFFFF' : activeSectionBg" :is-dark="false" />
      </template>
      <StudioNews />
      <StudioContacts :section-bg-color="activeSectionBg" :is-dark="false" />
    </main>

    <StudioFooter :shop-enabled="shopEnabled" />
  </div>
</template>

<script setup>
import StudioHeader from '../components/studio/StudioHeader.vue'
import StudioHero from '../components/studio/StudioHero.vue'
import StudioCatalog from '../components/studio/StudioCatalog.vue'
import StudioDirections from '../components/studio/StudioDirections.vue'
import StudioAbout from '../components/studio/StudioAbout.vue'
import StudioNews from '../components/studio/StudioNews.vue'
import StudioContacts from '../components/studio/StudioContacts.vue'
import StudioFooter from '../components/studio/StudioFooter.vue'
import { useStudioTheme } from '../composables/useStudioTheme.js'

const { activeSectionBg, nyNoOverlay, shopEnabled, aboutFirst } = useStudioTheme()
</script>

<style scoped>
.prism-font-active,
.prism-font-active * {
  text-rendering: geometricprecision;
  -webkit-font-smoothing: antialiased;
}
</style>
