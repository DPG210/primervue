<template>
    <div>
        <h1>Ejemplo directivas</h1>
        <h3>{{$data}}</h3>
        <label>Introduzca un número</label>
        <input type="number" v-model="numero">
        <h3 v-if="numero>0">POSITIVO</h3>
        <h3 v-else-if="numero < 0">Negativo</h3>
        <h3 v-else>Cero</h3>
    </div>
</template>

<script>
    export default{
        name:"DirectivasComponent",
        data(){
            return{
                numero:0,
                nombre:"Alumno"
            }
        }
    }
</script>