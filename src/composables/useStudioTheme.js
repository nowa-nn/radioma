import { ref, computed, watch } from 'vue'

export const sectionBgOptions = [
  { hex: '#D2D2D4', label: 'Текущий' },
  { hex: '#BFBFBF', label: 'Плотный' },
  { hex: '#CCCCCC', label: 'Средний' },
  { hex: '#D9D9D9', label: 'Нейтральный' },
  { hex: '#E0E0E0', label: 'Мягкий' },
  { hex: '#E6E6E6', label: 'Светлый' },
  { hex: '#ECECEC', label: 'Пепельный' },
  { hex: '#F2F2F2', label: 'Воздушный' },
  { hex: '#F7F7F7', label: 'Ультрасветлый' },
  { hex: '#FFFFFF', label: 'Белый' }
]

export const fontPairOptions = [
  { id: 'default', label: 'Исходный (Helvetica Neue)' },
  { id: 'futura', label: 'Jost + Helvetica' },
  { id: 'manrope', label: 'Manrope + Inter' },
  { id: 'montserrat', label: 'Montserrat + Inter' },
  { id: 'ibm-plex', label: 'IBM Plex Sans' },
  { id: 'golos', label: 'Onest + Golos Text' }
]

const activeSectionBg = ref('#D2D2D4')
const nyNoOverlay = ref(false)
const activeFontPair = ref('default')

function applyFontPair(pairId) {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-font-pair', pairId)
  }
}

applyFontPair(activeFontPair.value)

watch(activeFontPair, (val) => {
  applyFontPair(val)
})

const currentBgOption = computed(() =>
  sectionBgOptions.find((o) => o.hex === activeSectionBg.value) || sectionBgOptions[0]
)

export function useStudioTheme() {
  return {
    sectionBgOptions,
    fontPairOptions,
    activeSectionBg,
    currentBgOption,
    nyNoOverlay,
    activeFontPair
  }
}
