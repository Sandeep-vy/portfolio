<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvas = ref()
let observer
let frame
let phase = 0
let target = 0

function draw() {
  const el = canvas.value
  const ctx = el.getContext('2d')
  const ratio = Math.min(devicePixelRatio, 2)
  const width = el.clientWidth
  const height = el.clientHeight
  el.width = width * ratio
  el.height = height * ratio
  ctx.scale(el.width / 800, el.height / 600)
  const ink = ctx.createLinearGradient(60, 0, 800, 0)
  ink.addColorStop(0, '#327824')
  ink.addColorStop(.42, '#d8ff51')
  ink.addColorStop(.68, '#a7ff3d')
  ink.addColorStop(1, '#eeff98')
  ctx.strokeStyle = ink
  ctx.fillStyle = '#deffab'
  let seed = 377
  function random() {
    seed = seed * 16807 % 2147483647
    return seed / 2147483647
  }
  for (let i = 0; i < 390; i++) {
    ctx.globalAlpha = random() * .62
    const r = random() * 1.7
    ctx.fillRect(random() * 800, random() * 600, r, r)
  }
  // Each line is a depth slice of the same flowing surface.
  for (let row = 0; row <= 104; row++) {
    const z = row / 104
    ctx.globalAlpha = .34 + .32 * Math.cos(z * 7) ** 2
    ctx.lineWidth = .84
    ctx.beginPath()
    for (let x = 0; x <= 804; x += 3) {
      const u = x / 800
      const crest = Math.exp(-(((u - .58 - .19*z - phase) / .19) ** 2))
      const y = 283 + 171*z - 168*crest + 67*Math.sin(9*u - 4*z + phase*3)
        + 47*Math.sin(13*u + 5*z) + 20*Math.cos(5*u + z*6)
      ctx.lineTo(x, y)
      if (row % 5 === 0 && x % 21 === 0) {
        const size = random() * 2.6
        ctx.fillRect(x, y, size, size)
      }
    }
    ctx.stroke()
  }
}

function move(event) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  target = (event.clientX / innerWidth - .5) * .13
  if (!frame) frame = requestAnimationFrame(animate)
}
function animate() {
  phase += (target - phase) * .09
  draw()
  frame = Math.abs(phase - target) > .0005 ? requestAnimationFrame(animate) : null
}
onMounted(() => {
  observer = new ResizeObserver(draw)
  observer.observe(canvas.value)
  window.addEventListener('pointermove', move)
})
onUnmounted(() => {
  observer.disconnect()
  cancelAnimationFrame(frame)
  window.removeEventListener('pointermove', move)
})
</script>

<template><canvas ref="canvas" aria-hidden="true" class="wave"></canvas></template>
