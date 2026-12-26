<script setup>
import { ref, watchEffect } from 'vue'
import { ArrowUpRight, ArrowDown, Download, Github, Linkedin, Mail, MapPin, Sun, Moon, Terminal, Menu, X, Activity, Layers, Timer, Database, Award, BookOpen } from 'lucide-vue-next'
import Artwork from './Artwork.vue'
import Pipeline from './Pipeline.vue'

const params = new URLSearchParams(location.search)
const graphics = { stack: 'Server stack', globe: 'Particle globe', terrain: 'Digital terrain', cube: 'Modular cube', wave: 'Signal wave', knot: 'Sculpture' }
const gallery = params.has('artwork')
const art = Object.hasOwn(graphics, params.get('art')) ? params.get('art') : 'stack'
const light = ref(localStorage.getItem('appearance') === 'light')
watchEffect(() => {
  const mode = light.value ? 'light' : 'signal'
  document.body.dataset.theme = mode
  localStorage.setItem('appearance', mode)
})
const expanded = ref(false)
const menu = ref(false)
const links = ['Experience', 'Skills', 'Writing', 'Awards']
const socials = [
  [Github, 'GitHub', 'https://github.com/Sandeep-vy/'],
  [Linkedin, 'LinkedIn', 'https://www.linkedin.com/in/sandeep-vy-574733186/'],
  [Mail, 'Email', 'mailto:vysandeep3@gmail.com']
]
const metrics = [
  [Layers, '27M+', 'Active loans'],
  [Database, '500M+', 'Repayment records'],
  [Activity, '3,000+', 'Peak transactions/sec'],
  [Timer, '<440 ms', 'Read API p99 latency']
]
const lending = [
  ['Time complexity reduction', 'I reduced the time complexity of the loan repayment solver from O(n) to O(log n) by using binary search to find the required installment amount.'],
  ['Adapter pattern · Apache Fineract', 'I designed a Sharia-compliant co-ownership engine using the Adapter pattern. It recalculates customer and financier shares in real time and preserves an audit trail through disbursements, partial payments, foreclosures, write-offs and rescheduling.'],
  ['Batch processing · Quartz Scheduler', 'I own the scheduled jobs that accrue interest and apply overdue penalties to over one million loans each night. They process about 250 loans per second and finish in roughly 70 minutes.'],
  ['Production deployments · AWS EKS', 'I containerized the loan management system with Docker and authored Helm charts with client-specific configurations for Kubernetes deployments on AWS EKS.'],
  ['Production observability · Metrics and logs', 'I instrumented services with Micrometer, configured Prometheus to collect metrics and built Grafana dashboards. I use these metrics alongside application logs to diagnose production incidents.'],
  ['Team leadership and mentoring', 'I led a team of four through production fixes across multiple sprints and mentored 15 interns and junior engineers through code reviews and design feedback.']
]
const consulting = [
  ['REST API and database design', 'I designed normalized schemas from business requirements and built REST APIs with input validation and consistent error handling, applying SOLID principles.'],
  ['Microservice resilience · Spring Cloud', 'I designed an API gateway with Resilience4j circuit breakers, fallbacks and load balancing. I used Spring Cloud Config Server and service discovery to manage configuration and routing.'],
  ['Query optimization and automated testing', 'I optimized JPA queries with database indexes and tested application behavior with JUnit and Mockito, helping reduce bugs by 30%.'],
  ['Java concurrency · 50% less processing time', 'I parallelized video processing and file writes with Java multithreading, cutting the time needed to save large videos in half.'],
  ['Access control · Spring Security', 'I implemented role-based access control for form-based sign-in and JWT authentication.'],
  ['Frontend ownership and client delivery', 'I built the entire frontend in Vue and Quasar, gathered requirements and led demos. The project earned a 95% client satisfaction score.']
]
const roles = [
  { company: 'M2P Fintech', start: '2024-12', end: 'Present', title: 'Senior SDE 2',
    summary: 'I build and operate the core loan management system that generates 80% of company revenue. I lead production stability work across India, the Middle East and Southeast Asia.', work: lending },
  { company: 'LTIMindtree', start: '2021-08', end: 'Dec 2024', title: 'Senior Software Engineer',
    summary: 'I built Java microservices and a Vue frontend, halved video processing times and helped reduce bugs by 30%.', work: consulting }
]
const monthLabel = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" })
const firstMonth = Math.min(...roles.map(({ start }) => {
  const [year, month] = start.split("-").map(Number)
  return year * 12 + month - 1
}))
const today = new Date()
const elapsedMonths = today.getFullYear() * 12 + today.getMonth() - firstMonth
const experienceYears = Math.max(5.5, elapsedMonths / 12).toFixed(1)
const description = document.querySelector("meta[name=description]")
if (description) {
  description.content = description.content.replace("with experience in", `with ${experienceYears}+ years of experience in`)
}

const skills = [
  ['Backend', 'Java, Spring Boot, Spring Cloud, Spring Security, Hibernate/JPA, Resilience4j, Quartz'],
  ['Data & messaging', 'SQL, MySQL, PostgreSQL, Redis, Apache Kafka'],
  ['Architecture', 'System design, distributed systems, microservices, event-driven architecture, REST APIs, multithreading, data structures and algorithms'],
  ['Cloud & operations', 'AWS EKS, Docker, Kubernetes, Helm, Micrometer, Prometheus, Grafana'],
  ['Testing & development', 'JUnit, Mockito, Git, Claude Code, IntelliJ, VS Code, JavaScript, Vue, Quasar']
]
const resources = [
  ['Project Warrior Award', 'M2P Fintech · July 2025', 'https://drive.google.com/file/d/1Y2D65M92wOoR-fxUiH1Vqasiqp0w49Qb/view?usp=drivesdk'],
  ['Shooting Star Award', 'LTIMindtree · June 2023', 'https://drive.google.com/file/d/1WtH_0hXFEVn03F3NyjeVONaW-h5qTK0y/view?usp=drivesdk'],
  ['Spotlight Award', 'LTIMindtree · July 2022', 'https://drive.google.com/file/d/1WutCTs_P8pXxCmqBWwYIVgQT93wHVNVd/view?usp=drivesdk'],
  ['Analyzing and Processing of Astronomical Images using Deep Learning Techniques', 'IEEE · July 2021', 'https://ieeexplore.ieee.org/document/9622583'],
  ['Technical articles', 'GeeksforGeeks', 'https://www.geeksforgeeks.org/user/vysandeep3/contributions/']
]
</script>

<template>
  <header id="top">
    <div class="wrap row items-center justify-between">
      <a href="#top" class="logo" aria-label="Sandeep V Y home"><Terminal :size="26" :stroke-width="3"/> Sandeep</a>
      <nav v-if="!gallery" :class="{ visible: menu }" aria-label="Main">
        <a v-for="item in links" :key="item" :href="'#' + item.toLowerCase()" @click="menu = false">{{ item }}</a>
      </nav>
      <div class="row items-center">
        <q-btn flat round class="theme-toggle" :aria-label="light ? 'Switch to dark mode' : 'Switch to light mode'" :title="light ? 'Dark mode' : 'Light mode'" @click="light = !light">
          <component :is="light ? Moon : Sun" :size="22"/>
        </q-btn>
        <q-btn v-if="gallery" no-caps outline rounded href="/">Portfolio</q-btn>
        <q-btn v-else no-caps outline rounded href="#contact" @click="menu = false">Get in touch <ArrowUpRight :size="17"/></q-btn>
        <q-btn v-if="!gallery" flat round class="hamburger" aria-label="Toggle menu" :aria-expanded="menu" @click="menu = !menu"><component :is="menu ? X : Menu"/></q-btn>
      </div>
    </div>
  </header>
  <main v-if="gallery" class="wrap gallery">
    <h1>Choose a graphic</h1>
    <div class="options">
      <a v-for="(label,key,index) in graphics" :key="key" :href="'?art=' + key">
        <Artwork :art="key" :light="light"/>
        <div class="row items-center"><span>{{ 'ABCDEF'[index] }}</span>{{ label }}<ArrowUpRight :size="20"/></div>
      </a>
    </div>
  </main>
  <main v-else class="wrap">
    <section class="intro" aria-label="About">
      <img class="personal-art intro-art" src="/deadlift.png" alt="Neon illustration of an athlete lifting a barbell" />
      <div class="bio">
        <div class="bio-meta row items-center">
          <span class="experience-badge"><Award :size="17" aria-hidden="true"/>{{ experienceYears }}+ years of experience</span>
          <span class="location row items-center"><MapPin :size="16"/> Bengaluru, India</span>
        </div>
        <h1>Sandeep V Y</h1>
        <h2>Senior Backend Engineer</h2>
        <p><strong>I own backend systems from design to production.</strong> I build resilient microservices with Java, Spring Boot, and Kafka, and improve performance and stability at scale.</p>
        <div class="row items-center actions">
          <q-btn no-caps rounded unelevated class="primary" href="#experience">Explore work <ArrowDown :size="18"/></q-btn>
          <q-btn no-caps rounded outline href="/Sandeep-VY-Resume.pdf" download="Sandeep-VY-Resume.pdf"><Download :size="17"/> Download Resume</q-btn>
        </div>
        <div class="row items-center social">
          <a v-for="[icon,name,url] in socials" :key="name" :href="url" :aria-label="name" :title="name" target="_blank" rel="noopener"><component :is="icon" :size="21"/></a>
        </div>
      </div>
    </section>
    <section id="experience">
      <h2>Work experience</h2>
      <article v-for="role in roles" :key="role.company" class="job" :class="{ current: role.work === lending }">
        <div class="dates"><div><strong>{{ monthLabel.format(new Date(role.start)) }} – {{ role.end }}</strong></div></div>
        <div class="career">
          <h3>{{ role.company }}</h3>
          <h4>{{ role.title }}</h4>
          <p>{{ role.summary }}</p>
          <template v-if="role.work === lending">
            <aside class="stats" aria-label="M2P lending platform metrics">
              <div v-for="[icon,num,label] in metrics" :key="label">
                <component :is="icon" :size="20"/><strong>{{ num }}</strong><small>{{ label }}</small>
              </div>
            </aside>
            <Pipeline/>
          </template>
          <q-btn v-if="role.work === consulting" no-caps flat dense class="expand" :aria-expanded="expanded" @click="expanded = !expanded">
            {{ expanded ? 'Hide details −' : 'Show contributions +' }}
          </q-btn>
          <q-slide-transition>
          <div class="work" v-show="role.work === lending || expanded">
            <div v-for="[name,detail] in role.work" :key="name"><h5>{{ name }}</h5><p>{{ detail }}</p></div>
          </div>
          </q-slide-transition>
        </div>
      </article>
    </section>
    <section id="skills">
      <div class="section-heading"><h2>Skills</h2><img class="personal-art skills-art" src="/dance.png" alt="Neon illustration of a dancer in motion" /></div>
      <div v-for="[group,list] in skills" :key="group" class="skill"><h4>{{ group }}</h4><div>{{ list }}</div></div>
      <h3 class="education">Education</h3>
      <p>B.E. in Computer Science and Engineering · Global Academy of Technology, Bengaluru<br>2017–2021 · 8.1 CGPA</p>
    </section>
    <section v-for="group in ['Writing','Awards']" :id="group.toLowerCase()" :key="group">
      <h2>{{ group }}</h2>
      <a v-for="[name,source,url] in (group === 'Writing' ? resources.slice(3) : resources.slice(0,3))" :key="name" :href="url" target="_blank" rel="noopener" class="resource row items-center">
        <component :is="group === 'Awards' ? Award : BookOpen"/><div class="col">{{ name }}<small>{{ source }}</small></div><ArrowUpRight/>
      </a>
    </section>
    <footer id="contact">
      <img class="personal-art contact-art" src="/freeze.png" alt="Neon illustration of a dancer balancing on one arm" />
      <div class="contact-copy"><h2>Get in touch</h2>
      <a class="email" :href="socials[2][2]">vysandeep3@gmail.com <ArrowUpRight/></a></div>
      <div class="row justify-between"><span>© Sandeep V Y</span><a href="#top">Back to top ↑</a></div>
    </footer>
  </main>
</template>
