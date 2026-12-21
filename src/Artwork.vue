<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import Wave from './Wave.vue'
import Sculpture from './Sculpture.vue'

const props = defineProps({ art: String, light: Boolean })
const canvas = ref()
const { sin, cos, PI } = Math
let frame, angle = 0, target = 0

function draw() {
  if (!canvas.value) return
  const ctx = canvas.value.getContext('2d')
  ctx.setTransform(2,0,0,2,500,500)
  ctx.clearRect(-250,-250,500,500)
  const lime = props.light ? '#408100' : '#bdff48'
  const shade = props.light ? '#fcfff7' : '#0e1409'
  const glow = ctx.createRadialGradient(0,0,0,0,0,240)
  glow.addColorStop(0, props.light ? '#95ec2730' : '#9eff0026')
  glow.addColorStop(1,'transparent')
  ctx.fillStyle = glow
  ctx.fillRect(-250,-250,500,500)
  ctx.lineWidth = 1
  ctx.strokeStyle = lime
  ctx.fillStyle = lime

  function polygon(points, fill) {
    ctx.beginPath()
    for (const [x,y] of points) ctx.lineTo(x,y)
    ctx.closePath()
    ctx.fillStyle = fill
    ctx.fill()
    ctx.stroke()
  }
  function block(x,y,r,h,bright) {
    const d = r*.51
    const top = [[x-r,y],[x,y-d],[x+r,y],[x,y+d]]
    polygon([top[0],top[3],[x,y+d+h],[x-r,y+h]],bright ? '#8fbf33' : shade)
    polygon([top[2],top[3],[x,y+d+h],[x+r,y+h]],bright ? '#5b8423' : shade)
    polygon(top, bright ? '#cdff65' : (props.light ? '#dbedc3' : '#213415'))
  }
  if (props.art === 'stack') {
    ctx.rotate(angle*.24)
    for (let i=0;i<4;i++) {
      const y = 96-i*(73+angle*22)
      block(0,y,168,22,i===1)
      ctx.fillStyle = lime
      for (let j=0;j<11;j++) ctx.fillRect(-150+j*8,y+16+j*4.08,3,9)
      for (let j=0;j<3;j++) ctx.fillRect(126+j*10,y+28-j*5,5,5)
      if (i===3) {
        for(let k=1;k<13;k++) {
          const r = k*11
          polygon([[-r,y],[0,y-r*.51],[r,y],[0,y+r*.51]],'transparent')
        }
        block(0,y-8,41,8,true)
      }
    }
  }
  if (props.art === 'cube') {
    ctx.rotate(angle*.32)
    for(let level=0;level<5;level++) {
      for(let x=0;x<5;x++) for(let y=0;y<5;y++) {
        const spacing = 40+angle*9
        block((x-y)*spacing,(x+y-4)*spacing*.51 + (2-level)*spacing-16,
          33,33,(x*7+y*3+level*5)%11<2)
      }
    }
  }
  if (props.art === 'globe') {
    for(let i=0;i<6200;i++) {
      const y = 1-2*i/6200
      const r = Math.sqrt(1-y*y)
      const t = i*2.399963 + angle
      const x = cos(t)*r, z = sin(t)*r
      ctx.globalAlpha = z>0 ? .85 : .18
      const size = 1.2 + .85*cos(15*x+6*y+sin(10*y)*3+z*6)
      ctx.beginPath()
      ctx.arc(x*187,y*187,size,0,PI*2)
      ctx.fill()
    }
  }
  if (props.art === 'terrain') {
    for(let j=0;j<70;j++) {
      for(let i=0;i<116;i++) {
        const u = i/115, v = j/69
        const elevation = Math.exp(-((u-.55)**2*12+(v-.46)**2*9))
        const peak = 155 + 49*sin(u*13+v*7+angle*4)+32*cos(v*16-u*8)
        const x = (u-.5)*360 + (v-.5)*85
        const y = 50 + (v-.5)*218 - peak*elevation + 17*sin(u*10+v*8)
        ctx.globalAlpha = .2+.8*Math.min(1,elevation+v*.7)
        ctx.fillRect(x,y,1.6+v,1.6+v)
      }
    }
  }
  ctx.globalAlpha = 1
}
function animate() {
  angle += (target-angle)*.13
  draw()
  frame = Math.abs(target-angle) > .001 ? requestAnimationFrame(animate) : null
}
function move(event) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  target = event.type === 'pointerleave' ? 0 : event.offsetX/canvas.value.clientWidth-.5
  if (!frame) frame = requestAnimationFrame(animate)
}
watch(() => props.light,draw)
onMounted(draw)
onUnmounted(() => cancelAnimationFrame(frame))
</script>

<template>
  <div class="art" aria-hidden="true">
    <Wave v-if="art === 'wave'"/>
    <Sculpture v-else-if="art === 'knot'"/>
    <canvas v-else ref="canvas" width="1000" height="1000" @pointermove="move" @pointerleave="move"></canvas>
  </div>
</template>
