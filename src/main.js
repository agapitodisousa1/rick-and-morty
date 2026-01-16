import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'
const app = createApp(App)
import '@/firebase/config.js'
import '@/servicios/autenticacion.js'

app.use(router)

app.mount('#app')
