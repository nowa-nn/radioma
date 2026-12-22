<template>
  <router-view />
  <StudioThemePanel v-if="!hidePanel" />
</template>

<script setup>
import StudioThemePanel from './components/studio/StudioThemePanel.vue'
const hidePanel = import.meta.env.VITE_HIDE_PANEL === '1'
</script>

<style>
/* 1. Исходный (Helvetica Neue) — по умолчанию */
html[data-font-pair="default"] .prism-font-active,
html[data-font-pair="default"] .prism-font-active *,
html[data-font-pair="default"] .futura-heading,
html[data-font-pair="default"] .futura-heading *,
html[data-font-pair="default"] .futura-subtitle,
html[data-font-pair="default"] .futura-subtitle * {
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif !important;
}

/* 2. Jost + Helvetica */
html[data-font-pair="futura"] .prism-font-active,
html[data-font-pair="futura"] .prism-font-active * {
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif !important;
}
html[data-font-pair="futura"] .futura-heading,
html[data-font-pair="futura"] .futura-heading *,
html[data-font-pair="futura"] .futura-subtitle,
html[data-font-pair="futura"] .futura-subtitle *,
html[data-font-pair="futura"] h1,
html[data-font-pair="futura"] h1 *,
html[data-font-pair="futura"] h2,
html[data-font-pair="futura"] h2 * {
  font-family: 'Jost', 'Helvetica Neue', Arial, sans-serif !important;
}

/* 3. Manrope + Inter */
html[data-font-pair="manrope"] .prism-font-active,
html[data-font-pair="manrope"] .prism-font-active * {
  font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif !important;
}
html[data-font-pair="manrope"] .futura-heading,
html[data-font-pair="manrope"] .futura-heading *,
html[data-font-pair="manrope"] h1,
html[data-font-pair="manrope"] h1 *,
html[data-font-pair="manrope"] h2,
html[data-font-pair="manrope"] h2 *,
html[data-font-pair="manrope"] h3,
html[data-font-pair="manrope"] h3 * {
  font-family: 'Manrope', 'Inter', Arial, sans-serif !important;
}

/* 4. Montserrat + Inter */
html[data-font-pair="montserrat"] .prism-font-active,
html[data-font-pair="montserrat"] .prism-font-active * {
  font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif !important;
}
html[data-font-pair="montserrat"] .futura-heading,
html[data-font-pair="montserrat"] .futura-heading *,
html[data-font-pair="montserrat"] h1,
html[data-font-pair="montserrat"] h1 *,
html[data-font-pair="montserrat"] h2,
html[data-font-pair="montserrat"] h2 *,
html[data-font-pair="montserrat"] h3,
html[data-font-pair="montserrat"] h3 * {
  font-family: 'Montserrat', 'Inter', Arial, sans-serif !important;
}

/* 5. IBM Plex Sans */
html[data-font-pair="ibm-plex"] .prism-font-active,
html[data-font-pair="ibm-plex"] .prism-font-active *,
html[data-font-pair="ibm-plex"] .futura-heading,
html[data-font-pair="ibm-plex"] .futura-heading *,
html[data-font-pair="ibm-plex"] .futura-subtitle,
html[data-font-pair="ibm-plex"] .futura-subtitle * {
  font-family: 'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif !important;
}

/* 6. Onest + Golos Text */
html[data-font-pair="golos"] .prism-font-active,
html[data-font-pair="golos"] .prism-font-active * {
  font-family: 'Golos Text', 'Helvetica Neue', Arial, sans-serif !important;
}
html[data-font-pair="golos"] .futura-heading,
html[data-font-pair="golos"] .futura-heading *,
html[data-font-pair="golos"] h1,
html[data-font-pair="golos"] h1 *,
html[data-font-pair="golos"] h2,
html[data-font-pair="golos"] h2 *,
html[data-font-pair="golos"] h3,
html[data-font-pair="golos"] h3 * {
  font-family: 'Onest', 'Golos Text', Arial, sans-serif !important;
}
</style>
