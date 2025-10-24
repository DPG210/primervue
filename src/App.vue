<template>
 <div>
    <h1 style="color:red">Elemento estatico</h1>
    <MenuComponent></MenuComponent>
    <hr/>
    <router-view></router-view>
 </div>
</template>

<script>
// import CineComponent from './components/CineComponent.vue'
// import HomeComponent from './components/HomeComponent.vue'
// import MusicaComponent from './components/MusicaComponent.vue'
import MenuComponent from "./components/MenuComponent.vue"




export default {
  name: 'App',
  components: {
    MenuComponent
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
