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
        <nav class="flex items-center gap-2 text-xs text-[#575A5D] mb-6 flex-wrap">
          <router-link to="/studio" class="hover:text-[#0093CB] transition-colors">Главная</router-link>
          <span>/</span>
          <span class="text-[#2B2E30] font-medium">Согласие на обработку персональных данных</span>
        </nav>

        <article class="bg-white border border-slate-200/80 rounded-md overflow-hidden p-6 sm:p-10 lg:p-12 text-[#2B2E30] leading-relaxed text-sm sm:text-base space-y-8">
          <header class="border-b border-slate-200 pb-6">
            <h1 class="text-2xl sm:text-3xl font-bold text-[#2B2E30] tracking-[-0.025em] leading-tight">
              Согласие на обработку персональных данных
            </h1>
            <p class="text-xs text-[#575A5D] mt-2">
              Составлено в соответствии с требованиями части 1 статьи 9 Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных» (в редакции от 24.06.2025)
            </p>
          </header>

          <div class="p-4 sm:p-5 bg-[#F8F9FA] border border-slate-200 rounded-sm text-sm space-y-2">
            <p>
              Настоящим пользователь Сайта в сети «Интернет» <strong>radioma.ru</strong> (далее — «Субъект персональных данных» или «Пользователь»), действуя свободно, своей волей и в своем интересе, а также подтверждая свою дееспособность, дает свое конкретное, предметное, информированное, сознательное и однозначное согласие <strong>Обществу с ограниченной ответственностью «Радиома оборудование связи и навигации»</strong> (ООО «Радиома», ОГРН 1027700348210, ИНН 7728148920, КПП 772801001, адрес: 123104, г. Москва, ул. Малая Бронная, д. 2, стр. 1) (далее — «Оператор») на обработку своих персональных данных на указанных ниже условиях.
            </p>
          </div>

          <section class="space-y-3">
            <h2 class="text-lg font-bold text-[#2B2E30] border-l-4 border-[#0093CB] pl-3">
              1. Форма предоставления согласия
            </h2>
            <p>
              1.1. В соответствии с частью 1 статьи 9 Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных» (в ред. от 24.06.2025 № 156-ФЗ) настоящее Согласие оформлено отдельно от иных информации и (или) документов, которые подтверждает Пользователь.
            </p>
            <p>
              1.2. Факт предоставления согласия подтверждается совершением Пользователем конклюдентных действий при заполнении веб-форм на Сайте (включая формы «Связаться с нами», «Запрос коммерческого предложения» и иные интерактивные формы обратной связи): проставлением отметки («галочки») в специальном поле «я даю согласие на обработку моих персональных данных...» и последующим нажатием кнопки отправки формы («Отправить запрос» / «Отправить сообщение»).
            </p>
          </section>

          <section class="space-y-3">
            <h2 class="text-lg font-bold text-[#2B2E30] border-l-4 border-[#0093CB] pl-3">
              2. Перечень персональных данных, на обработку которых дается согласие
            </h2>
            <p>
              Настоящее Согласие распространяется на следующие категории и состав персональных данных:
            </p>
            <ul class="list-disc pl-5 space-y-1.5 text-sm">
              <li>фамилия, имя, отчество (или имя, указанное в форме);</li>
              <li>номер контактного телефона;</li>
              <li>наименование организации или ведомства, представителем которого является Пользователь (при добровольном указании);</li>
              <li>содержание обращения / интересующее направление деятельности и состав запрашиваемого оборудования;</li>
              <li>адрес электронной почты (при указании Пользователем в тексте обращения);</li>
              <li>технические параметры запроса: дата и время отправки веб-формы, сетевой IP-адрес устройства Пользователя, URL-адрес веб-страницы отправки.</li>
            </ul>
          </section>

          <section class="space-y-3">
            <h2 class="text-lg font-bold text-[#2B2E30] border-l-4 border-[#0093CB] pl-3">
              3. Цели обработки персональных данных
            </h2>
            <p>
              Обработка персональных данных Пользователя осуществляется исключительно в следующих конкретных целях:
            </p>
            <ul class="list-disc pl-5 space-y-1.5 text-sm">
              <li>прием, рассмотрение и обработка входящего обращения, запроса или заявки Пользователя, поступивших с Сайта radioma.ru;</li>
              <li>установление и поддержание связи с Пользователем посредством телефонных звонков и электронных сообщений;</li>
              <li>предоставление консультаций по техническим характеристикам оборудования профессиональной радиосвязи, систем безопасности мореплавания, судового и берегового навигационного оборудования;</li>
              <li>подготовка сметных расчетов, подбор оборудования и направление технико-коммерческих предложений (ТКП) по запросу Пользователя;</li>
              <li>совершение действий, направленных на заключение и исполнение договоров поставки, проектирования, монтажа и сервисного обслуживания оборудования радиосвязи по инициативе Пользователя (п. 5 ч. 1 ст. 6 Закона о персональных данных);</li>
              <li>защита Сайта от спам-ботов, противодействие несанкционированному доступу и предотвращение компьютерных атак (ст. 19 Закона о персональных данных).</li>
            </ul>
          </section>

          <section class="space-y-3">
            <h2 class="text-lg font-bold text-[#2B2E30] border-l-4 border-[#0093CB] pl-3">
              4. Перечень действий (операций) с персональными данными и способы обработки
            </h2>
            <p>
              4.1. Настоящее Согласие дается на совершение следующих действий (операций) с персональными данными: сбор, запись, систематизация, накопление, хранение, уточнение (обновление, изменение), извлечение, использование, передача (доступ уполномоченным сотрудникам Оператора), блокирование, удаление, уничтожение персональных данных.
            </p>
            <p>
              4.2. Обработка персональных данных может осуществляться смешанным способом: как с использованием средств автоматизации (автоматизированная обработка), так и без использования таких средств (неавтоматизированная обработка).
            </p>
            <p>
              4.3. <strong>Локализация данных (ч. 5 ст. 18 Закона о персональных данных в ред. от 28.02.2025 № 23-ФЗ):</strong> Базы данных, используемые для сбора, записи, накопления, хранения, уточнения и извлечения персональных данных граждан РФ, размещены строго на территории Российской Федерации. Трансграничная передача персональных данных не осуществляется.
            </p>
            <p>
              4.4. Оператор не осуществляет распространение персональных данных (раскрытие неопределенному кругу лиц), а также не передает персональные данные третьим лицам без специального согласия Пользователя, за исключением случаев, прямо установленных действующим законодательством Российской Федерации.
            </p>
          </section>

          <section class="space-y-3">
            <h2 class="text-lg font-bold text-[#2B2E30] border-l-4 border-[#0093CB] pl-3">
              5. Срок действия согласия и порядок его отзыва
            </h2>
            <p>
              5.1. Настоящее Согласие вступает в силу с момента его предоставления Пользователем (отправка веб-формы на Сайте) и действует до достижения целей обработки персональных данных либо до момента отзыва Согласия Пользователем (в зависимости от того, что наступит ранее).
            </p>
            <p>
              5.2. Согласие может быть отозвано Субъектом персональных данных в любой момент в соответствии с частью 2 статьи 9 Закона о персональных данных путем направления Оператору официального заявления:
            </p>
            <ul class="list-disc pl-5 space-y-1 text-sm">
              <li>в письменной форме по почтовому адресу: <strong class="text-[#171719]">123104, г. Москва, ул. Малая Бронная, д. 2, стр. 1, ООО «Радиома»</strong>;</li>
              <li>в форме электронного сообщения на адрес электронной почты: <a href="mailto:office@radioma.ru" class="text-[#0093CB] font-semibold hover:underline">office@radioma.ru</a> с темой письма: <em>«Отзыв согласия на обработку персональных данных»</em>.</li>
            </ul>
            <p>
              5.3. В случае отзыва Согласия Оператор обязан прекратить обработку персональных данных и уничтожить их в срок, не превышающий <strong>10 (десяти) рабочих дней</strong> с даты поступления указанного отзыва (часть 5 статьи 21 Закона о персональных данных), за исключением случаев, когда Оператор вправе продолжить обработку без согласия при наличии законных оснований, предусмотренных пунктами 2–11 части 1 статьи 6, частью 2 статьи 10 и частью 2 статьи 11 Закона о персональных данных.
            </p>
          </section>

          <section class="space-y-3">
            <h2 class="text-lg font-bold text-[#2B2E30] border-l-4 border-[#0093CB] pl-3">
              6. Подтверждение ознакомления с Политикой конфиденциальности
            </h2>
            <p>
              Пользователь подтверждает, что до момента предоставления настоящего Согласия ознакомлен с документом, определяющим политику Оператора в отношении обработки персональных данных —
              <router-link to="/studio/privacy" class="text-[#0093CB] font-semibold hover:underline">
                Политикой в отношении обработки персональных данных ООО «Радиома»
              </router-link>,
              постоянно размещенной в открытом доступе на Сайте по адресу: <strong class="font-mono text-[#171719]">radioma.ru/privacy</strong>.
            </p>
          </section>

          <section class="space-y-3">
            <h2 class="text-lg font-bold text-[#2B2E30] border-l-4 border-[#0093CB] pl-3">
              7. Сведения об Операторе
            </h2>
            <div class="bg-[#F8F9FA] p-4 sm:p-5 border border-slate-200 rounded-sm text-xs sm:text-sm space-y-1.5 leading-relaxed font-mono">
              <div class="font-bold font-sans text-[#2B2E30] text-sm sm:text-base mb-2">ООО «Радиома оборудование связи и навигации»</div>
              <div><span class="text-[#575A5D] font-sans">ИНН:</span> 7728148920 &bull; <span class="text-[#575A5D] font-sans">КПП:</span> 772801001</div>
              <div><span class="text-[#575A5D] font-sans">ОГРН:</span> 1027700348210 &bull; <span class="text-[#575A5D] font-sans">ОКПО:</span> 40284910</div>
              <div><span class="text-[#575A5D] font-sans">Адрес:</span> 123104, г. Москва, ул. Малая Бронная, д. 2, стр. 1</div>
              <div><span class="text-[#575A5D] font-sans">Телефон:</span> +7 (495) 725-6006</div>
              <div><span class="text-[#575A5D] font-sans">E-mail:</span> office@radioma.ru</div>
            </div>
          </section>

          <footer class="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <router-link to="/studio" class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0093CB] hover:text-[#007EAF] transition-colors">
              <span>←</span>
              <span>Вернуться на главную страницу</span>
            </router-link>
            <router-link to="/studio/privacy" class="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#575A5D] hover:text-[#2B2E30] font-medium transition-colors">
              <span>Политика конфиденциальности</span>
              <span>→</span>
            </router-link>
          </footer>
        </article>
      </div>
    </main>

    <StudioFooter />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import StudioHeader from '../components/studio/StudioHeader.vue'
import StudioFooter from '../components/studio/StudioFooter.vue'

const headerVariant = ref(4)
const h3TopColor = ref('blue')

function nextHeader() {
  headerVariant.value = (headerVariant.value % 6) + 1
}

function prevHeader() {
  headerVariant.value = ((headerVariant.value - 2 + 6) % 6) + 1
}

onMounted(() => {
  window.scrollTo({ top: 0, behavior: 'instant' })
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
