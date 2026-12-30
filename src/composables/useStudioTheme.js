import { ref, watch } from 'vue'

export const FIXED_SECTION_BG = '#D2D2D4'
export const FIXED_FONT_PAIR = 'golos' // Onest + Golos Text

const activeSectionBg = ref(FIXED_SECTION_BG)
const nyNoOverlay = ref(false)
const activeFontPair = ref(FIXED_FONT_PAIR)
const shopEnabled = ref(true)
const aboutFirst = ref(false)

function applyFontPair(pairId) {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-font-pair', pairId)
  }
}

applyFontPair(activeFontPair.value)

watch(activeFontPair, (val) => {
  applyFontPair(val)
})

export function useStudioTheme() {
  return {
    activeSectionBg,
    nyNoOverlay,
    activeFontPair,
    shopEnabled,
    aboutFirst
  }
}
