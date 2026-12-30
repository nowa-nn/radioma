<template>
  <!-- ======================================================================= -->
  <!-- ВАРИАНТ S1: Полноформатный на всю ширину экрана (без рамок)            -->
  <!-- ======================================================================= -->
  <section
    v-if="variant === 1"
    class="w-full relative overflow-hidden bg-[#07101C] text-white touch-pan-y flex flex-col justify-end min-h-[540px]"
    :class="s1HeightClass"
    @touchstart.passive="handleTouchStart"
    @touchmove.passive="handleTouchMove"
    @touchend="handleTouchEnd"
  >
    <Transition name="prism-slide">
      <div :key="currentSlideItem.id" class="absolute inset-0 w-full h-full pointer-events-none">
        <img
          :src="currentSlideItem.image"
          :alt="currentSlideItem.title"
          class="w-full h-full object-cover object-center prism-hero-media"
        />
        <div
          v-if="!(currentSlideItem.isNewYear && nyNoOverlay)"
          class="absolute inset-0 pointer-events-none"
          :style="currentSlideItem.isNewYear
            ? 'background: linear-gradient(180deg, rgba(7,16,28,0) 0%, rgba(7,16,28,0.06) 46%, rgba(7,16,28,0.32) 78%, rgba(7,16,28,0.52) 100%);'
            : 'background: linear-gradient(180deg, rgba(7,16,28,0.04) 0%, rgba(7,16,28,0.34) 36%, rgba(7,16,28,0.85) 70%, #07101C 100%);'"
        ></div>
      </div>
    </Transition>

    <div class="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-5 sm:pb-8 pt-10">
      <Transition name="prism-copy" mode="out-in">
        <div :key="activeCopyKey">
          <h1
            class="futura-heading font-bold text-white pl-1.5 -ml-1.5 pr-1"
            :class="prodMode
              ? 'text-xl/[1.26] sm:text-2xl/[1.26] lg:text-[32px]/[1.24] xl:text-[36px]/[1.24] tracking-[-0.03em] max-w-4xl'
              : 'text-[24px]/[1.22] sm:text-[34px]/[1.2] lg:text-[44px]/[1.18] xl:text-[50px]/[1.18] tracking-[-0.02em] max-w-5xl'"
            :style="currentSlideItem.isNewYear ? 'text-shadow: 0 1px 2px rgba(0, 0, 0, 0.95), 0 3px 10px rgba(0, 0, 0, 0.82);' : ''"
          >
            <template v-for="(part, pIdx) in activeTitleParts" :key="pIdx">
              <span v-if="pIdx > 0 && prodMode"> — </span>
              <img
                v-else-if="pIdx > 0"
                :src="`${baseUrl}images/radioma-dot.png`"
                alt=""
                aria-hidden="true"
                class="inline-block w-[0.57em] h-[0.57em] object-contain align-middle mx-[0.26em] -translate-y-[0.06em]"
              />
              <span>{{ part }}</span>
            </template>
          </h1>

          <div class="mt-3 sm:mt-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-5 lg:gap-10">
            <p
              class="futura-subtitle text-slate-200 text-xs sm:text-sm lg:text-base leading-relaxed max-w-2xl"
              :class="currentSlideItem.isNewYear ? 'text-white' : ''"
              :style="currentSlideItem.isNewYear ? 'text-shadow: 0 1px 2px rgba(0, 0, 0, 0.95), 0 2px 6px rgba(0, 0, 0, 0.85);' : ''"
            >
              {{ activeDescription }}
            </p>

            <div v-if="!currentSlideItem.isNewYear" class="flex flex-wrap items-center gap-3 flex-shrink-0">
              <a
                v-if="currentSlideItem.anchorLink"
                :href="currentSlideItem.anchorLink"
                class="inline-block bg-[#0093CB] hover:bg-[#007EAF] text-white font-semibold rounded-sm transition-colors text-xs sm:text-sm px-5 py-2.5 whitespace-nowrap"
              >
                {{ currentSlideItem.buttonText || 'Подробнее' }}
              </a>
              <router-link
                v-else-if="currentSlideItem.directionId"
                :to="`${routePrefix}/directions/${currentSlideItem.directionId}`"
                class="inline-block bg-[#0093CB] hover:bg-[#007EAF] text-white font-semibold rounded-sm transition-colors text-xs sm:text-sm px-5 py-2.5 whitespace-nowrap"
              >
                {{ currentSlideItem.buttonText || 'Подробнее' }}
              </router-link>
              <a
                href="#directions"
                class="inline-block border border-white/35 hover:border-white text-white font-medium rounded-sm transition-colors text-xs sm:text-sm px-4 py-2.5 whitespace-nowrap"
              >
                Все направления
              </a>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Полосы с плавным CSS-прогресс-баром (пролистанные заполнены на 100%) + кнопка паузы справа без подложки -->
      <div class="mt-6 sm:mt-7 w-full flex items-center gap-3 sm:gap-4">
        <div class="flex-1 grid gap-2 sm:gap-3" :style="{ gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))` }" role="tablist" aria-label="Слайды">
          <button
            v-for="(slide, idx) in slides"
            :key="slide.id"
            type="button"
            role="tab"
            :aria-selected="currentSlide === idx"
            :aria-label="`Слайд ${idx + 1}: ${slide.title}`"
            class="py-2 -my-2 cursor-pointer focus:outline-none group"
            @click="setSlide(idx)"
          >
            <div class="w-full h-[3px] rounded-full bg-white/25 group-hover:bg-white/40 transition-colors overflow-hidden">
              <!-- Пролистанные слайды: полностью заполнены -->
              <div v-if="idx < currentSlide" class="h-full w-full rounded-full bg-white/75"></div>
              <!-- Текущий слайд: плавная CSS-анимация 60fps без лагов -->
              <div
                v-else-if="idx === currentSlide"
                :key="`${currentSlide}-${animEpoch}`"
                class="h-full rounded-full bg-white/80 hero-progress-fill"
                :style="{ animationPlayState: isPaused ? 'paused' : 'running' }"
                @animationend="nextSlide"
              ></div>
            </div>
          </button>
        </div>

        <button
          type="button"
          class="flex-shrink-0 p-1 text-white/45 hover:text-white/85 transition-colors cursor-pointer focus:outline-none"
          :aria-label="isUserPaused ? 'Возобновить' : 'Пауза'"
          :title="isUserPaused ? 'Возобновить' : 'Пауза'"
          @click="togglePlayPause"
        >
          <svg v-if="isUserPaused" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
          <svg v-else class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 5h3.5v14H6zm8.5 0H18v14h-3.5z" />
          </svg>
        </button>
      </div>
    </div>
  </section>

  <!-- ======================================================================= -->
  <!-- ВАРИАНТ S2: Контейнерный со скругленными углами (по скриншоту + затемнение и текст) -->
  <!-- ======================================================================= -->
  <section
    v-else-if="variant === 2"
    class="w-full bg-white pt-2 sm:pt-3 pb-0 touch-pan-y"
    @touchstart.passive="handleTouchStart"
    @touchmove.passive="handleTouchMove"
    @touchend="handleTouchEnd"
  >
    <div class="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
      <div
        class="relative w-full overflow-hidden bg-[#07101C] text-white min-h-[480px] h-[calc(100svh-140px)] max-h-[660px] flex flex-col justify-end"
        :class="matchHeaderRadius ? 'rounded-[20px]' : 'rounded-md'"
      >
        <Transition name="prism-slide">
          <div :key="currentSlideItem.id" class="absolute inset-0 w-full h-full pointer-events-none">
            <img
              :src="currentSlideItem.image"
              :alt="currentSlideItem.title"
              class="w-full h-full object-cover object-center prism-hero-media"
            />
            <!-- Затемнение в нижней части изображения, продленное вверх для мобильной читаемости -->
            <div
              class="absolute inset-0 pointer-events-none"
              :style="currentSlideItem.isNewYear
                ? 'background: linear-gradient(180deg, rgba(7,16,28,0) 0%, rgba(7,16,28,0.16) 44%, rgba(7,16,28,0.58) 76%, rgba(7,16,28,0.8) 100%);'
                : 'background: linear-gradient(180deg, rgba(7,16,28,0.02) 0%, rgba(7,16,28,0.34) 36%, rgba(7,16,28,0.85) 70%, #07101C 100%);'"
            ></div>
          </div>
        </Transition>

        <div class="relative z-10 w-full px-4 sm:px-10 pb-5 sm:pb-8 pt-10">
          <Transition name="prism-copy" mode="out-in">
            <div :key="activeCopyKey">
              <h1 class="futura-heading text-[22px]/[1.14] sm:text-[36px]/[1.1] lg:text-[48px]/[1.08] xl:text-[51px]/[1.08] font-bold text-white tracking-[-0.02em] max-w-5xl pb-1 line-clamp-2">
                <template v-for="(part, pIdx) in activeTitleParts" :key="pIdx">
                  <img
                    v-if="pIdx > 0"
                    :src="`${baseUrl}images/radioma-dot.png`"
                    alt=""
                    aria-hidden="true"
                    class="inline-block w-[0.57em] h-[0.57em] object-contain align-middle mx-[0.26em] -translate-y-[0.06em]"
                  />
                  <span>{{ part }}</span>
                </template>
              </h1>

              <div class="mt-3 sm:mt-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-5 lg:gap-10">
                <p
              class="futura-subtitle text-slate-200 text-xs sm:text-sm lg:text-base leading-relaxed max-w-2xl"
              :class="currentSlideItem.isNewYear ? 'text-white' : ''"
              :style="currentSlideItem.isNewYear ? 'text-shadow: 0 1px 2px rgba(0, 0, 0, 0.95), 0 2px 6px rgba(0, 0, 0, 0.85);' : ''"
            >
                  {{ activeDescription }}
                </p>

                <div v-if="!currentSlideItem.isNewYear" class="flex flex-nowrap items-center gap-2.5 sm:gap-3 flex-shrink-0">
                  <span
                    v-if="currentSlideItem.routeLink"
                    class="inline-block bg-[#0093CB] text-white font-semibold rounded-sm text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5 whitespace-nowrap cursor-default select-none"
                  >
                    {{ currentSlideItem.buttonText || 'Подробнее' }}
                  </span>
                  <a
                    href="#directions"
                    class="inline-block border border-white/35 hover:border-white text-white font-medium rounded-sm transition-colors text-xs sm:text-sm px-3.5 sm:px-4 py-2 sm:py-2.5 whitespace-nowrap"
                  >
                    Все направления
                  </a>
                </div>
              </div>
            </div>
          </Transition>

          <div class="mt-6 sm:mt-7 w-full flex items-center gap-3 sm:gap-4">
            <div class="flex-1 grid gap-2 sm:gap-3" :style="{ gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))` }" role="tablist" aria-label="Слайды">
              <button
                v-for="(slide, idx) in slides"
                :key="slide.id"
                type="button"
                role="tab"
                :aria-selected="currentSlide === idx"
                :aria-label="`Слайд ${idx + 1}: ${slide.title}`"
                class="py-2 -my-2 cursor-pointer focus:outline-none group"
                @click="setSlide(idx)"
              >
                <div class="w-full h-[3px] rounded-full bg-white/25 group-hover:bg-white/40 transition-colors overflow-hidden">
                  <div v-if="idx < currentSlide" class="h-full w-full rounded-full bg-white/75"></div>
                  <div
                    v-else-if="idx === currentSlide"
                    :key="`${currentSlide}-${animEpoch}`"
                    class="h-full rounded-full bg-white/80 hero-progress-fill"
                    :style="{ animationPlayState: isPaused ? 'paused' : 'running' }"
                    @animationend="nextSlide"
                  ></div>
                </div>
              </button>
            </div>

            <button
              type="button"
              class="flex-shrink-0 p-1 text-white/45 hover:text-white/85 transition-colors cursor-pointer focus:outline-none"
              :aria-label="isUserPaused ? 'Возобновить' : 'Пауза'"
              :title="isUserPaused ? 'Возобновить' : 'Пауза'"
              @click="togglePlayPause"
            >
              <svg v-if="isUserPaused" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              <svg v-else class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 5h3.5v14H6zm8.5 0H18v14h-3.5z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ======================================================================= -->
  <!-- ВАРИАНТ S3: Морской контейнерный (только десктоп, без мобайла)         -->
  <!-- ======================================================================= -->
  <section
    v-else-if="variant === 3"
    class="hidden md:block w-full bg-white pt-3 sm:pt-4 pb-0 touch-pan-y"
    @touchstart.passive="handleTouchStart"
    @touchmove.passive="handleTouchMove"
    @touchend="handleTouchEnd"
  >
    <div class="max-w-[1360px] mx-auto px-0 sm:px-6 lg:px-10">
      <div class="relative w-full overflow-hidden sm:rounded-[24px] bg-[#07101C] text-white min-h-[380px] sm:h-[440px] flex flex-col justify-end">
        <Transition name="prism-slide">
          <div :key="currentSlideItem.id" class="absolute inset-0 w-full h-full pointer-events-none">
            <img
              :src="currentSlideItem.image"
              :alt="currentSlideItem.title"
              class="w-full h-full object-cover object-center prism-hero-media"
            />
            <div
              class="absolute inset-0 pointer-events-none"
              :style="currentSlideItem.isNewYear
                ? 'background: linear-gradient(180deg, rgba(7,16,28,0) 0%, rgba(7,16,28,0.16) 44%, rgba(7,16,28,0.58) 76%, rgba(7,16,28,0.8) 100%);'
                : 'background: linear-gradient(180deg, rgba(7,16,28,0.06) 0%, rgba(7,16,28,0.36) 40%, rgba(7,16,28,0.86) 76%, #07101C 100%);'"
            ></div>
          </div>
        </Transition>

        <div class="relative z-10 w-full px-4 sm:px-10 pb-5 sm:pb-7 pt-10">
          <Transition name="prism-copy" mode="out-in">
            <div :key="activeCopyKey">
              <h1 class="text-[17px]/[1.22] sm:text-2xl/[1.24] lg:text-[30px]/[1.24] font-bold text-white tracking-[-0.03em] max-w-4xl pb-1 line-clamp-2">
                {{ activeTitle }}
              </h1>

              <div class="mt-2.5 sm:mt-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-10">
                <p class="text-slate-200 text-xs sm:text-sm lg:text-[15px] leading-relaxed max-w-2xl">
                  {{ activeDescription }}
                </p>

                <div v-if="!currentSlideItem.isNewYear" class="flex flex-nowrap items-center gap-2.5 sm:gap-3 flex-shrink-0">
                  <span
                    v-if="currentSlideItem.routeLink"
                    class="inline-block bg-[#0093CB] text-white font-semibold rounded-[8px] text-xs sm:text-sm px-4 sm:px-5 py-2.5 whitespace-nowrap cursor-default select-none"
                  >
                    {{ currentSlideItem.buttonText || 'Подробнее' }}
                  </span>
                  <a
                    href="#directions"
                    class="inline-block border border-white/35 hover:border-white text-white font-medium rounded-[8px] transition-colors text-xs sm:text-sm px-3.5 sm:px-4 py-2.5 whitespace-nowrap"
                  >
                    Все направления
                  </a>
                </div>
              </div>
            </div>
          </Transition>

          <div class="mt-5 sm:mt-6 w-full flex items-center gap-3 sm:gap-4">
            <div class="flex-1 grid gap-2 sm:gap-3" :style="{ gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))` }" role="tablist" aria-label="Слайды">
              <button
                v-for="(slide, idx) in slides"
                :key="slide.id"
                type="button"
                role="tab"
                :aria-selected="currentSlide === idx"
                :aria-label="`Слайд ${idx + 1}: ${slide.title}`"
                class="py-2 -my-2 cursor-pointer focus:outline-none group"
                @click="setSlide(idx)"
              >
                <div class="w-full h-[3px] rounded-full bg-white/25 group-hover:bg-white/40 transition-colors overflow-hidden">
                  <div v-if="idx < currentSlide" class="h-full w-full rounded-full bg-white/75"></div>
                  <div
                    v-else-if="idx === currentSlide"
                    :key="`${currentSlide}-${animEpoch}`"
                    class="h-full rounded-full bg-white/80 hero-progress-fill"
                    :style="{ animationPlayState: isPaused ? 'paused' : 'running' }"
                    @animationend="nextSlide"
                  ></div>
                </div>
              </button>
            </div>

            <button
              type="button"
              class="flex-shrink-0 p-1 text-white/45 hover:text-white/85 transition-colors cursor-pointer focus:outline-none"
              :aria-label="isUserPaused ? 'Возобновить' : 'Пауза'"
              :title="isUserPaused ? 'Возобновить' : 'Пауза'"
              @click="togglePlayPause"
            >
              <svg v-if="isUserPaused" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              <svg v-else class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 5h3.5v14H6zm8.5 0H18v14h-3.5z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- ======================================================================= -->
  <!-- ВАРИАНТ S4: В стиле Prism (полноэкранный, зум фото + анимация текста)   -->
  <!-- ======================================================================= -->
  <section
    v-else-if="variant === 4"
    class="w-full relative overflow-hidden bg-[#08090D] text-white touch-pan-y flex flex-col justify-end min-h-[560px] h-[100svh]"
    @touchstart.passive="handleTouchStart"
    @touchmove.passive="handleTouchMove"
    @touchend="handleTouchEnd"
  >
    <!-- Фоновые фото с анимацией масштаба и проявления как на prism.top -->
    <Transition name="prism-slide">
      <div :key="currentSlideItem.id" class="absolute inset-0 w-full h-full pointer-events-none">
        <img
          :src="currentSlideItem.image"
          :alt="currentSlideItem.title"
          class="w-full h-full object-cover object-center prism-hero-media"
        />
        <!-- Двойной градиент как на prism.top -->
        <div
          class="absolute inset-0 pointer-events-none"
          :style="currentSlideItem.isNewYear
            ? 'background: linear-gradient(180deg, rgba(8,9,13,0) 0%, rgba(8,9,13,0.16) 44%, rgba(8,9,13,0.58) 76%, rgba(8,9,13,0.8) 100%);'
            : 'background: linear-gradient(90deg, rgba(8,9,13,0.88) 0%, rgba(8,9,13,0.42) 43%, rgba(8,9,13,0.08) 70%), linear-gradient(rgba(5,6,9,0.25) 0%, rgba(5,6,9,0.08) 32%, rgba(5,6,9,0.48) 58%, rgba(5,6,9,0.88) calc(100% - 150px), #08090D 100%);'"
        ></div>
      </div>
    </Transition>

    <div class="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-6 sm:pb-9 pt-24">
      <!-- Текст с анимацией появления снизу вверх; кнопка справа от текста без нижней линии -->
      <Transition name="prism-copy" mode="out-in">
        <div :key="activeCopyKey">
          <h1 class="text-2xl sm:text-4xl/[1.18] lg:text-[44px]/[1.18] font-bold text-white tracking-[-0.03em] max-w-4xl line-clamp-2 pb-1">
            {{ activeTitle }}
          </h1>

          <div class="mt-3 sm:mt-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-5 lg:gap-10">
            <p class="text-white/80 text-xs sm:text-sm lg:text-base leading-relaxed max-w-2xl">
              {{ activeDescription }}
            </p>

            <div v-if="!currentSlideItem.isNewYear" class="flex flex-wrap items-center gap-3 flex-shrink-0">
              <span class="group inline-flex items-center gap-3.5 text-xs sm:text-sm lg:text-base font-semibold text-white cursor-default select-none whitespace-nowrap">
                <span>{{ currentSlideItem.buttonText || 'Подробнее' }}</span>
                <svg class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6-6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Индикаторы слайдов (полосы прогресс-бара + кнопка паузы справа как в S1) -->
      <div class="mt-6 sm:mt-8 w-full flex items-center gap-3 sm:gap-4">
        <div class="flex-1 grid gap-2 sm:gap-3" :style="{ gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))` }" role="tablist" aria-label="Слайды">
          <button
            v-for="(slide, idx) in slides"
            :key="slide.id"
            type="button"
            role="tab"
            :aria-selected="currentSlide === idx"
            :aria-label="`Слайд ${idx + 1}: ${slide.title}`"
            class="py-2 -my-2 cursor-pointer focus:outline-none group"
            @click="setSlide(idx)"
          >
            <div class="w-full h-[3px] rounded-full bg-white/25 group-hover:bg-white/40 transition-colors overflow-hidden">
              <div v-if="idx < currentSlide" class="h-full w-full rounded-full bg-white/75"></div>
              <div
                v-else-if="idx === currentSlide"
                :key="`${currentSlide}-${animEpoch}`"
                class="h-full rounded-full bg-white/80 hero-progress-fill"
                :style="{ animationPlayState: isPaused ? 'paused' : 'running' }"
                @animationend="nextSlide"
              ></div>
            </div>
          </button>
        </div>

        <button
          type="button"
          class="flex-shrink-0 p-1 text-white/45 hover:text-white/85 transition-colors cursor-pointer focus:outline-none"
          :aria-label="isUserPaused ? 'Возобновить' : 'Пауза'"
          :title="isUserPaused ? 'Возобновить' : 'Пауза'"
          @click="togglePlayPause"
        >
          <svg v-if="isUserPaused" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
          <svg v-else class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 5h3.5v14H6zm8.5 0H18v14h-3.5z" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  variant: {
    type: Number,
    default: 1 // 1 = Полноформатный (без рамок), 2 = Контейнерный со скруглением (по скриншоту), 3 = Морской контейнерный
  },
  matchHeaderRadius: {
    type: Boolean,
    default: false
  },
  headerVariant: {
    type: Number,
    default: 1
  },
  showNewYearSlide: {
    type: Boolean,
    default: true
  },
  prodMode: {
    type: Boolean,
    default: false
  },
  nyNoOverlay: {
    type: Boolean,
    default: false
  }
})

const routePrefix = computed(() => (props.prodMode ? '' : '/studio'))

const s1HeightClass = computed(() => {
  if (props.headerVariant === 4) return 'h-[calc(100dvh-64px)] md:h-[100svh]'
  if (props.headerVariant === 2) return 'h-[calc(100dvh-64px)] md:h-[calc(100svh-65px)]'
  if (props.headerVariant === 3) return 'h-[calc(100dvh-64px)] md:h-[calc(100svh-107px)]'
  return 'h-[calc(100dvh-64px)] md:h-[calc(100svh-98px)]'
})

const baseUrl = import.meta.env.BASE_URL
const currentSlide = ref(0)
const animEpoch = ref(0)
const isUserPaused = ref(false)
const isHovered = ref(false)
const nyPhase = ref(0) // 0 = RU (первые 50%), 1 = EN (вторые 50%)
let nyTimer = null
let nyElapsed = 0
let nyStartedAt = 0

const isPaused = computed(() => isUserPaused.value || isHovered.value)

const newYearSlide = {
  id: 'new-year-2027',
  isNewYear: true,
  title: 'Дорогие друзья · с Новым 2027 Годом и Рождеством!',
  titles: [
    'Дорогие друзья · С Новым 2027 Годом и Рождеством!',
    'Dear friends · Merry Christmas and Happy New Year 2027!'
  ],
  descriptions: [
    'Желаем вам надежной связи, успешных проектов, стабильности и благополучия в наступающем году.',
    'Wishing you reliable communications, successful projects, stability, and prosperity in the coming year.'
  ],
  description: '',
  buttonText: '',
  routeLink: null,
  image: `${baseUrl}images/slide-newyear-2027.jpg`
}

const baseSlides = [
  {
    id: 'company-overview',
    title: 'РАДИОМА · Профессиональная радиосвязь и навигация с 1995 года',
    description: 'Отечественный производитель и системный интегратор ведомственных комплексов и систем связи.',
    buttonText: 'О компании',
    anchorLink: '#about',
    directionId: null,
    image: `${baseUrl}images/pome/dscf2.jpg`
  },
  {
    id: 'suds-ais',
    title: 'Оборудование систем управления движением судов · СУДС и АИС',
    description: 'Береговое и судовое оборудование АИС, лоцманские комплексы и системы.',
    buttonText: 'Подробнее',
    anchorLink: null,
    directionId: 'suds-ais',
    image: `${baseUrl}images/pome/dscf18.jpg`
  },
  {
    id: 'gmssb',
    title: 'Системы глобальной морской связи при бедствии (ГМССБ)',
    description: 'Комплексные береговые и судовые технические решения для несения непрерывной радиовахты в морских районах А1, А2 и А3, включая акваторию СМП.',
    buttonText: 'Подробнее',
    anchorLink: null,
    directionId: 'gmssb',
    image: `${baseUrl}images/pome/dscf05.jpg`
  },
  {
    id: 'marine-radio',
    title: 'Радиостанции для морского и речного флота',
    description: 'Береговые и судовые радиостанции (ПВ-КВ/УКВ) и носимые трансиверы морского и речного диапазонов частот, антенны и блоки питания.',
    buttonText: 'Подробнее',
    anchorLink: null,
    directionId: 'marine-radio',
    image: `${baseUrl}images/pome/dscf1.jpg`
  },
  {
    id: 'trunking',
    title: 'Системы подвижной радиосвязи (PMR/LMR)',
    description: 'Современное оборудование радиосвязи и навигации, в том числе собственного производства на территории Российской Федерации.',
    buttonText: 'Подробнее',
    anchorLink: null,
    directionId: 'trunking',
    image: `${baseUrl}images/slide-pmr-lmr.jpg`
  }
]

const slides = computed(() => (props.showNewYearSlide ? [newYearSlide, ...baseSlides] : baseSlides))
const currentSlideItem = computed(() => slides.value[currentSlide.value] || slides.value[0])
const activeTitle = computed(() => {
  const item = currentSlideItem.value
  if (item?.isNewYear && Array.isArray(item.titles)) {
    return item.titles[nyPhase.value] || item.titles[0]
  }
  return item?.title || ''
})
const activeTitleParts = computed(() => {
  return activeTitle.value.split(' · ').filter(Boolean)
})
const activeDescription = computed(() => {
  const item = currentSlideItem.value
  if (item?.isNewYear && Array.isArray(item.descriptions)) {
    return item.descriptions[nyPhase.value] || item.descriptions[0]
  }
  return item?.description || ''
})
const activeCopyKey = computed(() => {
  const item = currentSlideItem.value
  return item?.isNewYear ? `${item.id}-${nyPhase.value}` : item?.id
})

function clearNyTimer() {
  if (nyTimer) {
    clearTimeout(nyTimer)
    nyTimer = null
  }
}

function scheduleNySwitch(resetElapsed = false) {
  clearNyTimer()
  if (resetElapsed) {
    nyPhase.value = 0
    nyElapsed = 0
  }
  if (!currentSlideItem.value?.isNewYear || nyPhase.value === 1 || isPaused.value) return
  const remaining = Math.max(0, 3500 - nyElapsed)
  nyStartedAt = Date.now()
  nyTimer = setTimeout(() => {
    nyPhase.value = 1
    nyElapsed = 3500
    nyTimer = null
  }, remaining)
}

watch(isPaused, (paused) => {
  if (!currentSlideItem.value?.isNewYear || nyPhase.value === 1) return
  if (paused) {
    nyElapsed += Date.now() - nyStartedAt
    clearNyTimer()
  } else {
    scheduleNySwitch(false)
  }
})

watch(() => props.showNewYearSlide, () => {
  currentSlide.value = 0
  animEpoch.value += 1
  scheduleNySwitch(true)
})

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % slides.value.length
  animEpoch.value += 1
  scheduleNySwitch(true)
}

function prevSlide() {
  currentSlide.value = (currentSlide.value - 1 + slides.value.length) % slides.value.length
  animEpoch.value += 1
  scheduleNySwitch(true)
}

function setSlide(idx) {
  currentSlide.value = idx
  animEpoch.value += 1
  scheduleNySwitch(true)
}

function togglePlayPause() {
  isUserPaused.value = !isUserPaused.value
}

let touchStartX = 0
let touchStartY = 0
let touchEndX = 0
let touchEndY = 0

function handleTouchStart(e) {
  if (!e.touches || !e.touches.length) return
  touchStartX = e.touches[0].clientX
  touchStartY = e.touches[0].clientY
  touchEndX = touchStartX
  touchEndY = touchStartY
  isHovered.value = true
}

function handleTouchMove(e) {
  if (!e.touches || !e.touches.length) return
  touchEndX = e.touches[0].clientX
  touchEndY = e.touches[0].clientY
}

function handleTouchEnd() {
  const dx = touchEndX - touchStartX
  const dy = touchEndY - touchStartY
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    if (dx < 0) nextSlide()
    else prevSlide()
  }
  isHovered.value = false
}

onMounted(() => {
  slides.value.forEach(s => {
    const img = new Image()
    img.src = s.image
  })
  scheduleNySwitch(true)
})

onUnmounted(() => {
  clearNyTimer()
})
</script>

<style scoped>
@keyframes heroProgressFill {
  from {
    width: 0%;
  }
  to {
    width: 100%;
  }
}

.hero-progress-fill {
  animation: heroProgressFill 7s linear forwards;
}

@keyframes prismHeroIn {
  0% {
    opacity: 0;
    transform: scale(1.025);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.prism-hero-media {
  animation: prismHeroIn 1.4s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

.prism-slide-enter-active,
.prism-slide-leave-active {
  transition: opacity 0.65s, transform 0.85s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.prism-slide-enter-from {
  opacity: 0;
  transform: scale(1.025);
}
.prism-slide-leave-to {
  opacity: 0;
  transform: scale(1.01);
}

.prism-copy-enter-active,
.prism-copy-leave-active {
  transition: opacity 0.35s, transform 0.4s;
}
.prism-copy-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.prism-copy-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
