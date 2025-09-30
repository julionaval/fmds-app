import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Cadastro from '../pages/Cadastro.vue'
import Sobre from '../pages/Sobre.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/cadastro', name: 'Cadastro', component: Cadastro },
  { path: '/sobre', name: 'Sobre', component: Sobre }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
