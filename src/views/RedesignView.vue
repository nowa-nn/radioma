<template>
  <div class="min-h-screen bg-white font-sans antialiased text-[#2B2E30] flex flex-col relative">
    <!-- Сквозное полупрозрачное верхнее меню (DTC Codan style) -->
    <RedesignHeader />

    <main class="flex-grow">
      <!-- 1. Hero-слайдер от y=0 с локальным градиентом и контролами Play/Pause + точки -->
      <RedesignHeroSlider />

      <!-- 2. Направления деятельности на белом фоне: типографика + серые/синие плашки (TAIT style) -->
      <RedesignNavigationCards />

      <!-- 3. Новости на светло-серой плашке #F3F3F4 -->
      <RedesignNewsSection />

      <!-- 4. О компании на белом фоне с графитовой плашкой -->
      <RedesignAboutSection />

      <!-- 5. Контакты на светло-серой плашке #F3F3F4 -->
      <RedesignContactsSection />
    </main>

    <FooterSection />
  </div>
</template>

<script setup>
import RedesignHeader from '../components/redesign/RedesignHeader.vue'
import RedesignHeroSlider from '../components/redesign/RedesignHeroSlider.vue'
import RedesignNavigationCards from '../components/redesign/RedesignNavigationCards.vue'
import RedesignNewsSection from '../components/redesign/RedesignNewsSection.vue'
import RedesignAboutSection from '../components/redesign/RedesignAboutSection.vue'
import RedesignContactsSection from '../components/redesign/RedesignContactsSection.vue'
import FooterSection from '../components/FooterSection.vue'
</script>
