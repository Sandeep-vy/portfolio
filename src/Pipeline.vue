<script setup>
import { ref, nextTick } from 'vue'
import { gsap } from 'gsap'
import { ArrowRight } from 'lucide-vue-next'

const after = ref(true)
const chart = ref()
async function select(value) {
  if (value === after.value) return
  after.value = value
  await nextTick()
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  gsap.fromTo(chart.value.querySelectorAll('b'), { opacity: .2, y: 8 },
    { opacity: 1, y: 0, duration: .35, stagger: .1, overwrite: true })
}
</script>

<template>
  <article class="pipeline">
    <h5>Event-driven architecture · Apache Kafka</h5>
    <p>I co-designed a Kafka pipeline to process webhooks, SMS, accruals and downstream updates asynchronously. At about 1,000 events per second, we cut <strong>p99 write latency by 62%</strong>, from 3.7 to 1.4 seconds.</p>
    <div class="row items-center justify-between controls">
      <div class="switch">
        <q-btn v-for="state in [false,true]" :key="String(state)" rounded no-caps flat
          :aria-pressed="state === after" @click="select(state)">{{ state ? 'After' : 'Before' }}</q-btn>
      </div>
      <strong aria-live="polite">{{ after ? '1.4' : '3.7' }} s <small>p99</small></strong>
    </div>
    <div ref="chart" class="flow">
      <b>Loan write</b><ArrowRight/><b>{{ after ? 'Publish event' : 'Run follow-up tasks' }}</b><ArrowRight/><b>API response</b>
    </div>
    <div class="bar"><div :style="{width: after ? '37.84%' : '100%'}"></div></div>
    <small>{{ after ? 'Kafka consumers handle follow-up tasks independently.' : 'The caller waits for all follow-up tasks to finish.' }}</small>
  </article>
</template>
