import FavoritosView from '@/views/FavoritosView.vue'
import LoginView from '@/views/LoginView.vue'
import PersonajesView from '@/views/PersonajesView.vue'
import RegisterView from '@/views/RegisterView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/personajes', component: PersonajesView },
    { path: '/favoritos', component: FavoritosView, meta: {requiresAuth: true}},
    { path: '/login', component: LoginView },
    { path:'/register', component: RegisterView }
  ],
})

router.beforeEach((to, from, next) => {
  if(to.meta.requiresAuth){
    if(estaAutenticado()){
      next()
    }else{
      next('/login')
    }
  }else{
    next()
  }
})
export default router