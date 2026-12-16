<template>
  <div class="w-52 bg-[#1E2329] border border-white/15 rounded-md shadow-2xl p-2.5 text-white select-none">
    <!-- Квадрат насыщенности и яркости -->
    <div
      ref="svBox"
      class="relative w-full h-36 rounded-sm cursor-crosshair overflow-hidden"
      :style="{ backgroundColor: `hsl(${hue}, 100%, 50%)` }"
      @mousedown="startSvDrag"
      @touchstart.prevent="startSvTouch"
    >
      <div class="absolute inset-0 bg-gradient-to-r from-white to-transparent"></div>
      <div class="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
      <div
        class="absolute w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow pointer-events-none"
        :style="{ left: `${sat}%`, top: `${100 - val}%` }"
      ></div>
    </div>

    <!-- Ползунок оттенка (Hue) -->
    <div class="mt-2.5">
      <input
        v-model.number="hue"
        type="range"
        min="0"
        max="360"
        class="w-full h-2.5 rounded-full appearance-none cursor-pointer hue-slider"
        @input="emitFromHsv"
      />
    </div>

    <!-- HEX-код внутри палитры -->
    <div class="mt-2.5 flex items-center gap-2">
      <span
        class="w-6 h-6 rounded-sm border border-white/25 flex-shrink-0"
        :style="{ backgroundColor: modelValue }"
      ></span>
      <input
        :value="hexInput"
        type="text"
        maxlength="7"
        spellcheck="false"
        class="w-full h-6 px-2 text-[11px] font-mono uppercase bg-black/40 border border-white/20 rounded-sm text-white focus:border-[#0093CB] focus:outline-none"
        @input="onHexInput"
      />
      <button
        type="button"
        class="px-2 h-6 text-[10px] font-semibold bg-[#0093CB] hover:bg-[#007EAF] text-white rounded-sm cursor-pointer flex-shrink-0"
        @click="$emit('close')"
      >
        OK
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onUnmounted } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: '#D2D2D4'
  }
})

const emit = defineEmits(['update:modelValue', 'close'])

const svBox = ref(null)
const hue = ref(0)
const sat = ref(0)
const val = ref(83)
const hexInput = ref(props.modelValue.toUpperCase())

function hexToHsv(hex) {
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return null
  const r = parseInt(clean.slice(0, 2), 16) / 255
  const g = parseInt(clean.slice(2, 4), 16) / 255
  const b = parseInt(clean.slice(4, 6), 16) / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const d = max - min
  let h = 0
  if (d !== 0) {
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60
    else if (max === g) h = ((b - r) / d + 2) * 60
    else h = ((r - g) / d + 4) * 60
  }
  const s = max === 0 ? 0 : (d / max) * 100
  const v = max * 100
  return { h: Math.round(h), s: Math.round(s), v: Math.round(v) }
}

function hsvToHex(h, s, v) {
  const s1 = s / 100
  const v1 = v / 100
  const c = v1 * s1
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = v1 - c
  let r = 0, g = 0, b = 0
  if (h < 60) [r, g, b] = [c, x, 0]
  else if (h < 120) [r, g, b] = [x, c, 0]
  else if (h < 180) [r, g, b] = [0, c, x]
  else if (h < 240) [r, g, b] = [0, x, c]
  else if (h < 300) [r, g, b] = [x, 0, c]
  else [r, g, b] = [c, 0, x]
  const toHex = (n) => Math.round((n + m) * 255).toString(16).padStart(2, '0').toUpperCase()
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

watch(
  () => props.modelValue,
  (newVal) => {
    hexInput.value = newVal.toUpperCase()
    const parsed = hexToHsv(newVal)
    if (parsed) {
      hue.value = parsed.h
      sat.value = parsed.s
      val.value = parsed.v
    }
  },
  { immediate: true }
)

function emitFromHsv() {
  const hex = hsvToHex(hue.value, sat.value, val.value)
  hexInput.value = hex
  emit('update:modelValue', hex)
}

function updateSvFromPoint(clientX, clientY) {
  if (!svBox.value) return
  const rect = svBox.value.getBoundingClientRect()
  const x = Math.max(0, Math.min(rect.width, clientX - rect.left))
  const y = Math.max(0, Math.min(rect.height, clientY - rect.top))
  sat.value = Math.round((x / rect.width) * 100)
  val.value = Math.round(100 - (y / rect.height) * 100)
  emitFromHsv()
}

function onMouseMove(e) {
  updateSvFromPoint(e.clientX, e.clientY)
}

function stopDrag() {
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('mouseup', stopDrag)
}

function startSvDrag(e) {
  updateSvFromPoint(e.clientX, e.clientY)
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mouseup', stopDrag)
}

function onTouchMove(e) {
  if (e.touches[0]) updateSvFromPoint(e.touches[0].clientX, e.touches[0].clientY)
}

function stopTouch() {
  window.removeEventListener('touchmove', onTouchMove)
  window.removeEventListener('touchend', stopTouch)
}

function startSvTouch(e) {
  if (e.touches[0]) updateSvFromPoint(e.touches[0].clientX, e.touches[0].clientY)
  window.addEventListener('touchmove', onTouchMove, { passive: true })
  window.addEventListener('touchend', stopTouch)
}

function onHexInput(e) {
  let raw = e.target.value.trim().toUpperCase()
  if (!raw.startsWith('#')) raw = `#${raw}`
  hexInput.value = raw
  if (/^#[0-9A-F]{6}$/.test(raw)) {
    emit('update:modelValue', raw)
  }
}

onUnmounted(() => {
  stopDrag()
  stopTouch()
})
</script>

<style scoped>
.hue-slider {
  background: linear-gradient(
    to right,
    #ff0000 0%,
    #ffff00 17%,
    #00ff00 33%,
    #00ffff 50%,
    #0000ff 67%,
    #ff00ff 83%,
    #ff0000 100%
  );
}
.hue-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 12px;
  height: 12px;
  border-radius: 9999px;
  background: #ffffff;
  border: 1.5px solid #1e2329;
  cursor: pointer;
}
</style>
