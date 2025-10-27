//NECESITAMOS LAS LIBRERIAS DE NAVEGACION QUE HEMOS
//INCLUIDO CON npm install vue-router
import { createRouter, createWebHistory } from 'vue-router'

import CineComponent from './components/CineComponent.vue'
import HomeComponent from './components/HomeComponent.vue'
import MusicaComponent from './components/MusicaComponent.vue'
import Ciclovida from "./components/CicloVida.vue"
import DirectivasComponent from "./components/DirectivasComponent.vue"
import ParImpar from "./components/ParImpar.vue"
import PropiedadConmutada from "./components/PropiedadConmutada.vue"
import MetodosFilters from "./components/MetodosFilters.vue"

//UN ARRAY CON LAS RUTAS DE NAVEGACION
const myRoutes=[
    {path:"/", component: HomeComponent},
    {path:"/musica", component: MusicaComponent},
    {path:"/cine", component: CineComponent},
    {path:"/ciclovida", component: Ciclovida},
    {path:"/directivas", component: DirectivasComponent},
    {path:"/parimpar", component: ParImpar},
    {path:"/conmutada", component: PropiedadConmutada},
    {path:"/filters", component: MetodosFilters}

]

//CREAMOS UNA VARIABLE PARA EL router INDICANDO EL TIPO DE NAVEGACION Y
// LAS RUTAS
const router = createRouter({
    history:createWebHistory(),
    routes:myRoutes
})

//LA CONSTATENTE router ES LA QUE UTILIZARA EL FICHERO main.js
//DEBEMOS EXPORTARLA PARA QUE SEA UTILIZADA
export default router;