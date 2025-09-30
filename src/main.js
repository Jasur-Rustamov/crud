import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'


const app = createApp(App)
app.use(router)
import { MotionPlugin } from '@vueuse/motion'
app.use(MotionPlugin)


app.mount('#app')
