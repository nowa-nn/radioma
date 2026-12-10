<template>
  <div class="min-h-screen bg-white text-slate-900 font-sans antialiased flex flex-col">
    <!-- 1. Двухуровневый строгий коммерческий хедер -->
    <header class="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <!-- Верхняя служебная строка -->
      <div class="hidden md:block bg-slate-50 border-b border-slate-200/80 text-xs text-slate-600">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div class="flex items-center gap-5">
            <span class="flex items-center gap-1.5">
              <MapPin class="w-3.5 h-3.5 text-[#0077B6]" />
              <span>г. Москва, ул. Малая Бронная, д. 2, стр. 1</span>
            </span>
            <span class="flex items-center gap-1.5">
              <Clock class="w-3.5 h-3.5 text-[#0077B6]" />
              <span>Пн–Пт: 09:00–18:00 (МСК)</span>
            </span>
            <a href="mailto:office@radioma.ru" class="flex items-center gap-1.5 hover:text-[#0077B6] transition-colors">
              <Mail class="w-3.5 h-3.5 text-[#0077B6]" />
              <span>office@radioma.ru</span>
            </a>
          </div>
          <nav class="flex items-center gap-5 font-medium text-slate-600">
            <a href="#catalog" @click="scrollTo('#catalog', $event)" class="hover:text-[#0077B6] transition-colors">Каталог</a>
            <a href="#solutions" @click="scrollTo('#solutions', $event)" class="hover:text-[#0077B6] transition-colors">Оборудование</a>
            <a href="#news" @click="scrollTo('#news', $event)" class="hover:text-[#0077B6] transition-colors">Новости</a>
            <a href="#about" @click="scrollTo('#about', $event)" class="hover:text-[#0077B6] transition-colors">О компании</a>
            <a href="#contacts" @click="scrollTo('#contacts', $event)" class="hover:text-[#0077B6] transition-colors">Контакты</a>
          </nav>
        </div>
      </div>

      <!-- Основная панель хедера -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <!-- Логотип -->
        <a href="#top" @click="scrollTo('#top', $event)" class="flex items-center gap-3 flex-shrink-0" aria-label="РАДИОМА">
          <img
            :src="`${baseUrl}logo-photoroom.png`"
            alt="РАДИОМА"
            class="h-8 sm:h-9 w-auto object-contain"
          />
        </a>

        <!-- Кнопка каталога + Поиск (десктоп) -->
        <div class="hidden lg:flex items-center flex-1 max-w-xl gap-2.5 mx-4">
          <a
            href="#catalog"
            @click="scrollTo('#catalog', $event)"
            class="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B1F3A] hover:bg-[#143159] text-white text-xs font-semibold rounded transition-colors flex-shrink-0"
          >
            <LayoutGrid class="w-4 h-4" />
            <span>Каталог</span>
          </a>
          <div class="relative flex-1">
            <input
              v-model.trim="searchQuery"
              type="search"
              placeholder="Поиск по категориям и оборудованию (например: антенны, АИС, ГМССБ)..."
              class="w-full pl-3.5 pr-9 py-2 text-xs bg-slate-50 border border-slate-300 rounded focus:bg-white focus:border-[#0077B6] focus:outline-none transition-colors"
              @keydown.enter="scrollTo('#catalog')"
            />
            <Search class="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <!-- Контакты и CTA -->
        <div class="hidden md:flex items-center gap-4 flex-shrink-0">
          <div class="text-right">
            <a href="tel:+74957256006" class="block text-sm sm:text-base font-bold text-slate-900 hover:text-[#0077B6] transition-colors leading-tight">
              +7 (495) 725-6006
            </a>
            <span class="block text-[11px] text-slate-500">Отдел продаж и инжиниринга</span>
          </div>
          <button
            type="button"
            class="px-4 py-2.5 bg-[#0077B6] hover:bg-[#005F92] text-white text-xs sm:text-sm font-semibold rounded transition-colors cursor-pointer"
            @click="openFeedback('Запрос коммерческого предложения', 'Обращение с главной страницы')"
          >
            Запросить КП
          </button>
        </div>

        <!-- Бургер для мобильных -->
        <button
          type="button"
          class="md:hidden p-2 text-slate-700 hover:text-[#0077B6] focus:outline-none"
          aria-label="Открыть меню"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <X v-if="mobileMenuOpen" class="w-6 h-6" />
          <Menu v-else class="w-6 h-6" />
        </button>
      </div>

      <!-- Мобильное меню -->
      <div v-if="mobileMenuOpen" class="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4">
        <div class="relative">
          <input
            v-model.trim="searchQuery"
            type="search"
            placeholder="Поиск по каталогу..."
            class="w-full pl-3.5 pr-9 py-2 text-sm bg-slate-50 border border-slate-300 rounded focus:bg-white focus:border-[#0077B6] focus:outline-none"
          />
          <Search class="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
        <nav class="flex flex-col divide-y divide-slate-100 text-sm font-semibold">
          <a href="#catalog" @click="scrollTo('#catalog', $event)" class="py-2.5 text-slate-800 hover:text-[#0077B6]">Каталог оборудования</a>
          <a href="#solutions" @click="scrollTo('#solutions', $event)" class="py-2.5 text-slate-800 hover:text-[#0077B6]">Ключевые решения</a>
          <a href="#news" @click="scrollTo('#news', $event)" class="py-2.5 text-slate-800 hover:text-[#0077B6]">Новости</a>
          <a href="#about" @click="scrollTo('#about', $event)" class="py-2.5 text-slate-800 hover:text-[#0077B6]">О компании</a>
          <a href="#contacts" @click="scrollTo('#contacts', $event)" class="py-2.5 text-slate-800 hover:text-[#0077B6]">Контакты</a>
        </nav>
        <div class="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
          <div>
            <a href="tel:+74957256006" class="block text-sm font-bold text-slate-900">+7 (495) 725-6006</a>
            <span class="block text-xs text-slate-500">09:00–18:00 МСК</span>
          </div>
          <button
            type="button"
            class="px-4 py-2 bg-[#0077B6] text-white text-xs font-semibold rounded"
            @click="mobileMenuOpen = false; openFeedback('Запрос коммерческого предложения', 'Мобильное меню')"
          >
            Запросить КП
          </button>
        </div>
      </div>
    </header>

    <main id="top" class="flex-grow">
      <!-- 2. Строгий коммерческий Hero-блок (по структуре ведущих B2B-магазинов) -->
      <section class="bg-slate-50 border-b border-slate-200 py-6 sm:py-8">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            <!-- Главный баннер (7 колонок) -->
            <div class="lg:col-span-7 relative bg-[#0B1F3A] text-white rounded overflow-hidden border border-slate-800 flex flex-col justify-between min-h-[360px] sm:min-h-[420px]">
              <img
                :src="`${baseUrl}images/pome/dscf2.jpg`"
                alt="Системы радиосвязи и навигации РАДИОМА"
                class="absolute inset-0 w-full h-full object-cover opacity-35"
              />
              <div class="absolute inset-0 bg-gradient-to-r from-[#0B1F3A] via-[#0B1F3A]/90 to-[#0B1F3A]/60"></div>

              <div class="relative z-10 p-6 sm:p-8 lg:p-10 flex flex-col justify-between h-full">
                <div>
                  <div class="inline-block text-[11px] font-semibold uppercase tracking-wider text-sky-300 border border-sky-400/30 bg-sky-950/50 px-2.5 py-1 rounded mb-4">
                    Инжиниринг и поставки оборудования связи
                  </div>
                  <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-white">
                    Системы радиосвязи и навигации
                    <span class="block text-sky-300 mt-1">с 1995 года</span>
                  </h1>
                  <p class="mt-4 text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
                    Поставка, проектирование и ввод в эксплуатацию комплексов ГМССБ, систем СУДС-АИС «ТРИТОН», морских и наземных радиостанций, а также антенно-фидерного оборудования и блоков питания ANLI.
                  </p>
                </div>

                <div class="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#catalog"
                    @click="scrollTo('#catalog', $event)"
                    class="inline-flex items-center gap-2 px-5 py-3 bg-[#0077B6] hover:bg-[#0093CB] text-white text-sm font-semibold rounded transition-colors"
                  >
                    <span>Перейти в каталог</span>
                    <ArrowRight class="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    class="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold rounded transition-colors cursor-pointer"
                    @click="openFeedback('Расчёт спецификации и КП', 'Запрос с первого экрана')"
                  >
                    <span>Запросить расчёт сметы</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Правая витрина 4 быстрых переходов (5 колонок, как на Krikam / Ant-Depot) -->
            <div class="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
              <a
                v-for="tile in heroTiles"
                :key="tile.title"
                :href="tile.href"
                @click="tile.isAnchor ? scrollTo(tile.href, $event) : null"
                class="group relative bg-white border border-slate-200 rounded overflow-hidden flex flex-col justify-between p-4 hover:border-[#0077B6] transition-colors shadow-sm"
              >
                <div class="flex items-start justify-between gap-2">
                  <span class="text-[11px] font-semibold uppercase tracking-wide text-[#0077B6]">
                    {{ tile.tag }}
                  </span>
                  <ArrowUpRight class="w-4 h-4 text-slate-400 group-hover:text-[#0077B6] transition-colors flex-shrink-0" />
                </div>
                <div class="my-3 h-24 rounded bg-slate-100 overflow-hidden border border-slate-100">
                  <img
                    :src="`${baseUrl}${tile.image}`"
                    :alt="tile.title"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div>
                  <div class="text-sm font-bold text-slate-900 group-hover:text-[#0077B6] transition-colors leading-snug">
                    {{ tile.title }}
                  </div>
                  <div class="text-xs text-slate-500 mt-1 line-clamp-1">
                    {{ tile.subtitle }}
                  </div>
                </div>
              </a>
            </div>
          </div>

          <!-- 3. Полоса преимуществ (4 колонки, стандартный паттерн коммерческих магазинов) -->
          <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div
              v-for="item in trustItems"
              :key="item.title"
              class="bg-white border border-slate-200 rounded px-4 py-3.5 flex items-start gap-3"
            >
              <div class="w-9 h-9 rounded bg-sky-50 border border-sky-100 text-[#0077B6] flex items-center justify-center flex-shrink-0">
                <component :is="item.icon" class="w-5 h-5" />
              </div>
              <div>
                <div class="text-xs sm:text-sm font-bold text-slate-900">{{ item.title }}</div>
                <div class="text-xs text-slate-500 mt-0.5 leading-snug">{{ item.desc }}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Категории каталога (ANLI.ru + Направления РАДИОМА) -->
      <section id="catalog" class="py-12 sm:py-16 bg-white border-b border-slate-200 scroll-mt-24">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Категории каталога и направления
              </h2>
              <p class="text-sm text-slate-600 mt-1.5 max-w-2xl">
                Поставляем линейку антенно-фидерного оборудования ANLI, а также судовые и береговые комплексы радиосвязи и навигации собственного производства.
              </p>
            </div>

            <!-- Переключатель групп каталога -->
            <div class="inline-flex bg-slate-100 p-1 rounded border border-slate-200 self-start md:self-auto">
              <button
                v-for="tab in catalogTabs"
                :key="tab.id"
                type="button"
                class="px-3.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer"
                :class="activeCatalogTab === tab.id ? 'bg-white text-[#0077B6] shadow-sm' : 'text-slate-600 hover:text-slate-900'"
                @click="activeCatalogTab = tab.id"
              >
                {{ tab.label }}
              </button>
            </div>
          </div>

          <!-- Подраздел 1: Категории каталога ANLI (http://www.anli.ru/) -->
          <div v-if="filteredAnliCategories.length > 0" class="mb-10">
            <div class="flex items-center justify-between border-b border-slate-200 pb-2.5 mb-5">
              <h3 class="text-sm font-bold uppercase tracking-wider text-slate-700">
                Оборудование ANLI — Антенны, кабели и источники питания
              </h3>
              <span class="text-xs text-slate-500">Разделы каталога anli.ru</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              <div
                v-for="cat in filteredAnliCategories"
                :key="cat.id"
                class="bg-white border border-slate-200 rounded p-5 flex flex-col justify-between hover:border-[#0077B6] transition-colors"
              >
                <div>
                  <div class="flex items-center justify-between gap-2 mb-3">
                    <div class="w-10 h-10 rounded bg-slate-100 border border-slate-200 text-[#0B1F3A] flex items-center justify-center">
                      <component :is="cat.icon" class="w-5 h-5" />
                    </div>
                    <span class="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      {{ cat.badge }}
                    </span>
                  </div>
                  <h4 class="text-base font-bold text-slate-900">{{ cat.title }}</h4>
                  <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {{ cat.description }}
                  </p>
                  <ul class="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
                    <li
                      v-for="sub in cat.subcategories"
                      :key="sub"
                      class="text-xs text-slate-700 flex items-center gap-1.5"
                    >
                      <ChevronRight class="w-3.5 h-3.5 text-[#0077B6] flex-shrink-0" />
                      <span>{{ sub }}</span>
                    </li>
                  </ul>
                </div>

                <div class="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <router-link
                    :to="cat.link"
                    class="text-xs font-semibold text-[#0077B6] hover:underline"
                  >
                    Подробнее →
                  </router-link>
                  <button
                    type="button"
                    class="text-xs font-semibold text-slate-700 hover:text-[#0077B6] cursor-pointer"
                    @click="openFeedback('Запрос прайс-листа: ' + cat.title, cat.title)"
                  >
                    Запросить цену
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Подраздел 2: Судовые, береговые и ведомственные системы РАДИОМА -->
          <div v-if="filteredRadiomaCategories.length > 0">
            <div class="flex items-center justify-between border-b border-slate-200 pb-2.5 mb-5">
              <h3 class="text-sm font-bold uppercase tracking-wider text-slate-700">
                Судовые, береговые и ведомственные системы связи РАДИОМА
              </h3>
              <span class="text-xs text-slate-500">Проектирование, поставка и сервис</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              <router-link
                v-for="dir in filteredRadiomaCategories"
                :key="dir.id"
                :to="`/directions/${dir.id}`"
                class="group bg-slate-50 border border-slate-200 rounded overflow-hidden flex flex-col hover:border-[#0077B6] hover:bg-white transition-colors"
              >
                <div class="h-36 bg-slate-200 overflow-hidden relative">
                  <img
                    :src="`${baseUrl}${dir.image}`"
                    :alt="dir.shortTitle"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div class="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div class="text-[11px] font-medium text-[#0077B6] mb-1">
                      {{ dir.category }}
                    </div>
                    <h4 class="text-sm font-bold text-slate-900 group-hover:text-[#0077B6] transition-colors leading-snug">
                      {{ dir.shortTitle }}
                    </h4>
                    <p class="text-xs text-slate-600 mt-1.5 line-clamp-3 leading-relaxed">
                      {{ dir.lead }}
                    </p>
                  </div>
                  <div class="mt-3 pt-2.5 border-t border-slate-200/80 text-xs font-semibold text-[#0077B6] flex items-center justify-between">
                    <span>Открыть раздел</span>
                    <ArrowRight class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </router-link>
            </div>
          </div>

          <div
            v-if="filteredAnliCategories.length === 0 && filteredRadiomaCategories.length === 0"
            class="text-center py-10 bg-slate-50 border border-slate-200 rounded"
          >
            <p class="text-sm text-slate-600">По запросу «{{ searchQuery }}» категории не найдены.</p>
            <button
              type="button"
              class="mt-3 text-xs font-semibold text-[#0077B6] hover:underline cursor-pointer"
              @click="searchQuery = ''; activeCatalogTab = 'all'"
            >
              Сбросить фильтр
            </button>
          </div>
        </div>
      </section>

      <!-- 5. Ключевые позиции и решения (витрина оборудования с запросом КП) -->
      <section id="solutions" class="py-12 sm:py-16 bg-slate-50 border-b border-slate-200 scroll-mt-24">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Востребованное оборудование и комплексы
              </h2>
              <p class="text-sm text-slate-600 mt-1.5">
                Сертифицированная аппаратура для морского, речного флота и объектов береговой инфраструктуры.
              </p>
            </div>
            <button
              type="button"
              class="text-xs sm:text-sm font-semibold text-[#0077B6] hover:underline self-start sm:self-auto cursor-pointer"
              @click="openFeedback('Запрос полного прайс-листа', 'Запрос прайс-листа на оборудование')"
            >
              Запросить актуальный прайс-лист →
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <div
              v-for="item in featuredEquipment"
              :key="item.name"
              class="bg-white border border-slate-200 rounded p-5 flex flex-col justify-between"
            >
              <div>
                <div class="h-40 bg-slate-50 border border-slate-100 rounded mb-4 overflow-hidden flex items-center justify-center">
                  <img
                    :src="`${baseUrl}${item.image}`"
                    :alt="item.name"
                    class="w-full h-full object-cover"
                  />
                </div>
                <div class="text-[11px] font-semibold text-[#0077B6] mb-1">{{ item.status }}</div>
                <h3 class="text-sm font-bold text-slate-900 leading-snug">{{ item.name }}</h3>
                <p class="text-xs text-slate-600 mt-2 leading-relaxed">{{ item.spec }}</p>
              </div>

              <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <router-link
                  :to="item.link"
                  class="text-xs font-medium text-slate-600 hover:text-[#0077B6]"
                >
                  Характеристики
                </router-link>
                <button
                  type="button"
                  class="px-3 py-1.5 bg-[#0077B6] hover:bg-[#005F92] text-white text-xs font-semibold rounded transition-colors cursor-pointer"
                  @click="openFeedback('Запрос стоимости: ' + item.name, item.name)"
                >
                  Запросить КП
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. Новости компании -->
      <section id="news" class="py-12 sm:py-16 bg-white border-b border-slate-200 scroll-mt-24">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Новости компании
              </h2>
              <p class="text-sm text-slate-600 mt-1.5">
                Испытания техники, ввод объектов в эксплуатацию и обновления линеек оборудования.
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <article
              v-for="article in latestNews"
              :key="article.id"
              class="bg-slate-50 border border-slate-200 rounded p-5 flex flex-col justify-between hover:border-[#0077B6] hover:bg-white transition-colors"
            >
              <div>
                <div class="flex items-center justify-between gap-2 text-[11px] text-slate-500 mb-2.5">
                  <span>{{ article.date }}</span>
                  <span class="font-medium text-[#0077B6]">{{ article.category }}</span>
                </div>
                <h3 class="text-sm font-bold text-slate-900 leading-snug">
                  <router-link :to="`/news/${article.id}`" class="hover:text-[#0077B6] transition-colors">
                    {{ article.title }}
                  </router-link>
                </h3>
                <p class="text-xs text-slate-600 mt-2.5 leading-relaxed line-clamp-3">
                  {{ article.summary }}
                </p>
              </div>

              <div class="mt-4 pt-3 border-t border-slate-200/80">
                <router-link
                  :to="`/news/${article.id}`"
                  class="text-xs font-semibold text-[#0077B6] hover:underline"
                >
                  Читать подробнее →
                </router-link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- 7. О компании и сертификаты -->
      <section id="about" class="py-12 sm:py-16 bg-slate-50 border-b border-slate-200 scroll-mt-24">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div class="lg:col-span-8 space-y-4">
              <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                О компании РАДИОМА
              </h2>
              <div class="space-y-3.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                <p>
                  <strong>Компания РАДИОМА</strong> с момента своего основания в <strong>1995 году</strong> специализируется на комплексных поставках, проектировании, оснащении и сервисном обслуживании аппаратуры радиосвязи и навигационного оборудования для морского и речного флота, береговой инфраструктуры и ведомственных сетей связи. За историю предприятия с 1995 года действовало несколько юридических лиц, однако РАДИОМА всегда оставалась единой компанией с непрерывным инженерным опытом, собственными разработками и неизменными стандартами надежности.
                </p>
                <p>
                  За все время успешной реализации проектов с 1995 года группа компаний РАДИОМА спроектировала, реализовала и технически сопроводила сотни системных разработок с самой широкой географией внедрения — от Калининграда до побережья Камчатки, от Арктики до акватории Черного и Каспийского моря.
                </p>
                <p>
                  Компания РАДИОМА является признанным изготовителем радио- и навигационного оборудования (Свидетельство о признании Российского Морского Регистра Судоходства), поставляя проверенную аппаратуру под зарегистрированными торговыми марками <strong>«РАДИОМА»</strong> и <strong>«САНТЕЙ МОБАЙЛ»</strong> с обеспечением пусконаладочных работ, гарантийного и сервисного сопровождения.
                </p>
              </div>

              <!-- Ключевые показатели -->
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
                <div class="bg-white border border-slate-200 rounded p-4">
                  <div class="text-xl font-bold text-[#0077B6]">С 1995 г.</div>
                  <div class="text-xs text-slate-600 mt-1">Непрерывный инженерный опыт в радиосвязи и навигации</div>
                </div>
                <div class="bg-white border border-slate-200 rounded p-4">
                  <div class="text-xl font-bold text-[#0077B6]">А1–А4</div>
                  <div class="text-xs text-slate-600 mt-1">Оснащение судов и береговых центров ГМССБ и АИС</div>
                </div>
                <div class="bg-white border border-slate-200 rounded p-4">
                  <div class="text-xl font-bold text-[#0077B6]">РМРС / РКО</div>
                  <div class="text-xs text-slate-600 mt-1">Свидетельства признания изготовителя и одобрения типа</div>
                </div>
              </div>
            </div>

            <!-- Свидетельство справа -->
            <div class="lg:col-span-4 bg-white border border-slate-200 rounded p-4 sm:p-5">
              <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Сертификация оборудования
              </div>
              <a
                :href="`${baseUrl}certificate-aquatoria.pdf`"
                target="_blank"
                rel="noopener noreferrer"
                class="block group"
                title="Открыть свидетельство об одобрении типа аппаратуры «АКВАТОРИЯ 0.3» (PDF)"
              >
                <img
                  :src="`${baseUrl}certificate-aquatoria.jpg`"
                  alt="Свидетельство об одобрении типа аппаратуры АКВАТОРИЯ 0.3 (Росморречфлот, № SB-12/1-3319-2024)"
                  class="w-full h-auto max-h-[360px] object-contain mx-auto border border-slate-200 rounded"
                />
                <div class="mt-3 text-xs font-semibold text-[#0077B6] group-hover:underline text-center">
                  Свидетельство «АКВАТОРИЯ 0.3» (PDF) →
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 8. Контакты (без блока реквизитов, с картой и формой обращения) -->
      <section id="contacts" class="py-12 sm:py-16 bg-white scroll-mt-24">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="mb-8">
            <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Контакты
            </h2>
            <p class="text-sm text-slate-600 mt-1.5">
              Центральный офис ООО «Радиома» в Москве. Консультации инженеров, подбор оборудования и расчёт смет.
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div class="lg:col-span-5 bg-slate-50 border border-slate-200 rounded p-6 sm:p-7 flex flex-col justify-between">
              <div class="space-y-5">
                <h3 class="text-base font-bold text-slate-900 border-b border-slate-200 pb-3">
                  Центральный офис
                </h3>

                <div class="space-y-4 text-sm">
                  <div>
                    <div class="text-xs font-medium text-slate-500">Адрес</div>
                    <div class="font-semibold text-slate-900 mt-0.5">
                      123104, г. Москва, ул. Малая Бронная, д. 2, стр. 1
                    </div>
                    <a
                      href="https://yandex.ru/maps/?text=123104%2C%20%D0%B3.%20%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D1%83%D0%BB.%20%D0%9C%D0%B0%D0%BB%D0%B0%D1%8F%20%D0%91%D1%80%D0%BE%D0%BD%D0%BD%D0%B0%D1%8F%2C%20%D0%B4.%202%2C%20%D1%81%D1%82%D1%80.%201"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-block text-xs text-[#0077B6] hover:underline mt-1"
                    >
                      Показать на Яндекс.Картах →
                    </a>
                  </div>

                  <div>
                    <div class="text-xs font-medium text-slate-500">Телефон и факс</div>
                    <a href="tel:+74957256006" class="block text-lg font-bold text-slate-900 hover:text-[#0077B6] mt-0.5">
                      +7 (495) 725-6006
                    </a>
                    <div class="text-xs text-slate-500 mt-0.5">Факс: (495) 725-60-08</div>
                  </div>

                  <div>
                    <div class="text-xs font-medium text-slate-500">Электронная почта</div>
                    <a href="mailto:office@radioma.ru" class="font-semibold text-[#0077B6] hover:underline mt-0.5 inline-block">
                      office@radioma.ru
                    </a>
                  </div>

                  <div>
                    <div class="text-xs font-medium text-slate-500">Режим работы</div>
                    <div class="text-slate-800 mt-0.5">Понедельник — пятница: с 09:00 до 18:00 (МСК)</div>
                    <div class="text-xs text-slate-500">Суббота, воскресенье: выходные дни</div>
                  </div>
                </div>
              </div>

              <div class="mt-6 pt-5 border-t border-slate-200">
                <button
                  type="button"
                  class="w-full py-3 px-4 bg-[#0077B6] hover:bg-[#005F92] text-white text-sm font-semibold rounded transition-colors cursor-pointer"
                  @click="openFeedback('Связаться с офисом РАДИОМА', 'Обращение из блока контактов')"
                >
                  Отправить заявку инженеру
                </button>
              </div>
            </div>

            <div class="lg:col-span-7 bg-slate-100 border border-slate-200 rounded overflow-hidden min-h-[340px] sm:min-h-[400px] relative">
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=37.598185%2C55.759081&z=17&pt=37.598185%2C55.759081,pm2blm"
                class="w-full h-full border-0 absolute inset-0"
                frameborder="0"
                allowfullscreen="true"
                title="Офис компании РАДИОМА — Москва, ул. Малая Бронная, д. 2, стр. 1"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- 9. Строгий коммерческий футер с 152-ФЗ -->
    <footer class="bg-[#0B1F3A] text-slate-300 border-t border-slate-800 py-10 sm:py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div class="md:col-span-4 space-y-3">
            <img :src="`${baseUrl}logo-white.png`" alt="РАДИОМА" class="h-12 w-auto object-contain" />
            <p class="text-xs text-slate-400 leading-relaxed">
              ООО «Радиома» — профессиональное оборудование радиосвязи, навигации, комплексы ГМССБ, АИС и антенно-фидерные устройства с 1995 года.
            </p>
          </div>

          <div class="md:col-span-3 space-y-2 text-xs">
            <div class="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Каталог ANLI</div>
            <div class="flex flex-col space-y-2">
              <a href="#catalog" @click="scrollTo('#catalog', $event)" class="hover:text-white transition-colors">Антенны (базовые, авто, портативные)</a>
              <a href="#catalog" @click="scrollTo('#catalog', $event)" class="hover:text-white transition-colors">Антенные крепления</a>
              <a href="#catalog" @click="scrollTo('#catalog', $event)" class="hover:text-white transition-colors">ВЧ кабель 50 Ом</a>
              <a href="#catalog" @click="scrollTo('#catalog', $event)" class="hover:text-white transition-colors">Источники питания ANLI DP</a>
            </div>
          </div>

          <div class="md:col-span-2 space-y-2 text-xs">
            <div class="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Разделы</div>
            <div class="flex flex-col space-y-2">
              <a href="#solutions" @click="scrollTo('#solutions', $event)" class="hover:text-white transition-colors">Оборудование</a>
              <a href="#news" @click="scrollTo('#news', $event)" class="hover:text-white transition-colors">Новости</a>
              <a href="#about" @click="scrollTo('#about', $event)" class="hover:text-white transition-colors">О компании</a>
              <a href="#contacts" @click="scrollTo('#contacts', $event)" class="hover:text-white transition-colors">Контакты</a>
            </div>
          </div>

          <div class="md:col-span-3 space-y-2 text-xs">
            <div class="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Связь с нами</div>
            <a href="tel:+74957256006" class="block text-sm font-bold text-white hover:text-sky-300">+7 (495) 725-6006</a>
            <a href="mailto:office@radioma.ru" class="block text-sky-300 hover:underline">office@radioma.ru</a>
            <div class="text-slate-400 pt-1">123104, г. Москва, ул. Малая Бронная, д. 2, стр. 1</div>
          </div>
        </div>

        <div class="border-t border-slate-800 pt-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <div>© РАДИОМА 1995–2026. Все права защищены.</div>
          <div class="flex items-center gap-4 flex-wrap">
            <router-link to="/privacy" class="hover:text-white transition-colors">
              Политика конфиденциальности
            </router-link>
            <span class="text-slate-600 hidden sm:inline">•</span>
            <router-link to="/consent" class="hover:text-white transition-colors">
              Согласие на обработку персональных данных
            </router-link>
          </div>
        </div>
      </div>
    </footer>

    <!-- Единая форма заявки с 152-ФЗ и защитой от спама -->
    <FeedbackModal
      v-model="feedbackOpen"
      :title="feedbackTitle"
      :subject="feedbackSubject"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  MapPin,
  Clock,
  Mail,
  Search,
  LayoutGrid,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
  Award,
  Radio,
  Wrench,
  Cable,
  Zap,
  Antenna,
  Anchor
} from 'lucide-vue-next'
import FeedbackModal from '../components/FeedbackModal.vue'
import directionsData from '../data/directions.json'
import { newsArticles } from '../data/news.js'

const baseUrl = import.meta.env.BASE_URL
const mobileMenuOpen = ref(false)
const searchQuery = ref('')
const activeCatalogTab = ref('all')

const feedbackOpen = ref(false)
const feedbackTitle = ref('')
const feedbackSubject = ref('')

function openFeedback(title, subject) {
  feedbackTitle.value = title
  feedbackSubject.value = subject
  feedbackOpen.value = true
}

function scrollTo(hash, event) {
  if (event) event.preventDefault()
  mobileMenuOpen.value = false
  const el = document.querySelector(hash)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

const heroTiles = [
  {
    tag: 'ГМССБ / SOLAS',
    title: 'Комплексы ГМССБ',
    subtitle: 'Береговые и судовые системы А1–А4',
    image: 'images/pome/dscf05.jpg',
    href: '/directions/gmssb',
    isAnchor: false
  },
  {
    tag: 'СУДС — АИС',
    title: 'Системы «ТРИТОН»',
    subtitle: 'Лоцманские и береговые комплексы',
    image: 'images/pome/dscf18.jpg',
    href: '/directions/suds-ais',
    isAnchor: false
  },
  {
    tag: 'Каталог ANLI',
    title: 'Антенны и ВЧ-тракт',
    subtitle: 'Антенны, крепления, кабели 50 Ом',
    image: 'images/pome/dscf8.jpg',
    href: '#catalog',
    isAnchor: true
  },
  {
    tag: 'Инжиниринг',
    title: 'Радиоцентры под ключ',
    subtitle: 'Мачты, монтаж и пусконаладка',
    image: 'images/pome/dscf7.jpg',
    href: '/directions/radiocenters',
    isAnchor: false
  }
]

const trustItems = [
  {
    icon: Award,
    title: 'С 1995 года на рынке',
    desc: 'Более 30 лет опыта и сотни объектов от Калининграда до Камчатки'
  },
  {
    icon: ShieldCheck,
    title: 'Признание РМРС и РКО',
    desc: 'Сертифицированный изготовитель судового радиооборудования'
  },
  {
    icon: Radio,
    title: 'Собственные разработки',
    desc: 'Марки «РАДИОМА», «САНТЕЙ МОБАЙЛ», комплексы «ТРИТОН» и «АКВАТОРИЯ»'
  },
  {
    icon: Wrench,
    title: 'Полный цикл работ',
    desc: 'Проектирование, поставка, монтаж, пусконаладка и сервис'
  }
]

const catalogTabs = [
  { id: 'all', label: 'Все разделы' },
  { id: 'anli', label: 'Каталог ANLI' },
  { id: 'radioma', label: 'Системы РАДИОМА' }
]

// Категории каталога с http://www.anli.ru/
const anliCategories = [
  {
    id: 'anli-antennas',
    title: 'Антенны',
    badge: '27–5800 МГц',
    icon: Antenna,
    description: 'Широкий спектр базовых и мобильных антенн ANLI для любительских и профессиональных систем связи.',
    subcategories: [
      'Антенны базовые OMNI',
      'Автомобильные антенны',
      'Портативные антенны'
    ],
    link: '/directions/antennas'
  },
  {
    id: 'anli-mounts',
    title: 'Антенные крепления',
    badge: 'Все типы монтажа',
    icon: Anchor,
    description: 'Надёжные узлы крепления для транспорта и стационарных объектов различной конфигурации.',
    subcategories: [
      'С магнитным основанием',
      'Врезные и капот-багажник',
      'Крепления на мачту'
    ],
    link: '/directions/antennas'
  },
  {
    id: 'anli-cable',
    title: 'ВЧ кабель',
    badge: '50 Ом / ISO-9002',
    icon: Cable,
    description: 'Высококачественные марки коаксиального кабеля с низким затуханием для профессиональных АФУ.',
    subcategories: [
      'Коаксиальный кабель 50 Ом',
      'ВЧ-разъемы и переходники',
      'Готовые кабельные сборки'
    ],
    link: '/directions/antennas'
  },
  {
    id: 'anli-power',
    title: 'Источники питания',
    badge: 'ANLI DP-Series',
    icon: Zap,
    description: 'Линейка профессиональных блоков питания ANLI DP-Series, адаптированных к работе в РФ с 1998 г.',
    subcategories: [
      'Стабилизированные БП ANLI DP',
      'Судовые буферные ИБП',
      'Резервное электропитание'
    ],
    link: '/directions/gmssb'
  }
]

const filteredAnliCategories = computed(() => {
  if (activeCatalogTab.value === 'radioma') return []
  const q = searchQuery.value.toLowerCase()
  if (!q) return anliCategories
  return anliCategories.filter(
    c =>
      c.title.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.subcategories.some(s => s.toLowerCase().includes(q))
  )
})

const filteredRadiomaCategories = computed(() => {
  if (activeCatalogTab.value === 'anli') return []
  const q = searchQuery.value.toLowerCase()
  if (!q) return directionsData
  return directionsData.filter(
    d =>
      d.shortTitle.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      d.lead.toLowerCase().includes(q)
  )
})

const featuredEquipment = [
  {
    name: 'Лоцманский комплекс АИС «Тритон-92Л»',
    status: 'Собственная разработка',
    spec: 'АИС класса А (AIS PPU), встроенный 24-канальный ГНСС ГЛОНАСС/GPS, точность до 2 м в дифф. режиме.',
    image: 'images/pome/dscf18.jpg',
    link: '/directions/suds-ais'
  },
  {
    name: 'АПК НАВТЕКС «АКВАТОРИЯ 0.3»',
    status: 'Одобрено Росморречфлотом',
    spec: 'Аппаратно-программный комплекс приема и обработки навигационных и метеопредупреждений (518 / 490 кГц).',
    image: 'images/pome/dscf05.jpg',
    link: '/directions/gmssb'
  },
  {
    name: 'Судовая радиостанция Icom IC-GM1600R',
    status: 'Сертификат РМРС / РКО',
    spec: 'Аварийно-спасательная носимая УКВ радиостанция ГМССБ в водонепроницаемом корпусе IPX7.',
    image: 'images/pome/dscf1.jpg',
    link: '/directions/marine-radio'
  },
  {
    name: 'Антенны и блоки питания ANLI',
    status: 'Склад и под заказ',
    spec: 'Базовые антенны OMNI, автомобильные и портативные антенны (27–5800 МГц), коаксиальный кабель и БП DP-Series.',
    image: 'images/pome/dscf8.jpg',
    link: '/directions/antennas'
  }
]

const latestNews = computed(() => newsArticles.slice(0, 4))
</script>
