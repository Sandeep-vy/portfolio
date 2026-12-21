<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const canvas = ref()
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const { sin, cos, PI } = Math
let angle = 0
let target = 0
let frame

// Rotate a trefoil in space, then project its cross sections onto the canvas.
function point(t) {
  const x = 60 * (sin(t) + 2 * sin(2*t))
  const y = 60 * (cos(t) - 2 * cos(2*t))
  const z = -92 * sin(3*t)
  const side = x*cos(angle) + z*sin(angle)
  return {
    x: side*.94 - y*.34,
    y: side*.34 + y*.94,
    z: z*cos(angle) - x*sin(angle)
  }
}

function draw() {
  const ctx = canvas.value.getContext('2d')
  ctx.setTransform(2,0,0,2,500,500)
  ctx.clearRect(-250,-250,500,500)
  const rings = []
  for (let i = 0; i < 320; i++) {
    const t = i * PI / 160
    const p = point(t)
    const next = point(t+.001)
    const dx = next.x - p.x
    const dy = next.y - p.y
    const dz = next.z - p.z
    const radius = 50 + p.z*.055
    rings.push({ ...p, radius, tilt: Math.atan2(dy,dx),
      depth: Math.abs(dz) / Math.hypot(dx,dy,dz), copper: i >= 62 && i < 73 })
  }

  for (const ring of rings.sort((a,b) => a.z - b.z)) {
    const { x,y,radius,tilt,depth,copper,z } = ring
    ctx.save()
    ctx.translate(x,y)
    const shine = ctx.createLinearGradient(-radius*.65,-radius*.75,radius*.65,radius*.75)
    const colors = copper
      ? ['#85360e','#ffd4a2','#ea682b','#963408','#ff9b52']
      : ['#263409','#ecffc5','#9edc32','#183400','#b3ed42']
    const stops = [0,.21,.46,.84,1]
    colors.forEach((color,i) => shine.addColorStop(stops[i],color))
    ctx.rotate(tilt)
    ctx.beginPath()
    ctx.ellipse(0,0,Math.max(3.4,depth*radius),radius,0,0,PI*2)
    ctx.fillStyle = shine
    ctx.fill()
    ctx.fillStyle = 'rgba(14,28,4,' + (.24 - z*.002) + ')'
    ctx.fill()
    ctx.strokeStyle = 'rgba(0,24,24,.68)'
    ctx.lineWidth = 1.4
    ctx.stroke()
    ctx.restore()
  }
}

function animate() {
  angle += (target - angle) * .12
  draw()
  frame = Math.abs(target-angle) > .001 ? requestAnimationFrame(animate) : null
}
function turn(event) {
  if (motion.matches) return
  target = event.type === 'pointerleave' ? 0 : (event.offsetX / canvas.value.clientWidth - .5) * .95
  if (!frame) frame = requestAnimationFrame(animate)
}
onMounted(draw)
onUnmounted(() => cancelAnimationFrame(frame))
</script>

<template>
  <canvas ref="canvas" width="1000" height="1000" aria-hidden="true"
    @pointermove="turn" @pointerleave="turn"></canvas>
</template>
