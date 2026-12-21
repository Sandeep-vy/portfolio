import { createApp } from 'vue'
import { Quasar, QBtn, QSlideTransition } from 'quasar'
import 'quasar/dist/quasar.css'
import '@fontsource-variable/manrope'
import './style.scss'
import App from './App.vue'

createApp(App).use(Quasar, { components: { QBtn, QSlideTransition } }).mount('#app')
