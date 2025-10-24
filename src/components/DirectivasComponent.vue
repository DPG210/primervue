<template>
    <div>
        <h1>Ejemplo directivas</h1>
        <h3>{{$data}}</h3>
        <ul v-if="series.length>0" >
            <li v-for="serie in series" :key="serie" id="lista">
                {{serie}}
            </li>
        </ul>
        <label>Introduzca un número</label>
        <input type="number" v-model="numero"><br><br>
        <label>Serie</label>
        <input type="text" v-model="serieNueva"><br><br>
        <button @click="nuevaSerie()">Nueva serie?</button>
        <h3 v-if="numero>0">POSITIVO</h3>
        <h3 v-else-if="numero < 0">Negativo</h3>
        <h3 v-else>Cero</h3>
        <h3 v-if="numero%2 == 0">Par</h3>
        <h3 v-else>Impar</h3>
    </div>
</template>

<script>
    export default{
        name:"DirectivasComponent",
        data(){
            return{
                series:["Futurama"," Mindhunter"," The Boys"," Stranger Things"],
                numero:0,
                nombre:"Alumno",
                serieNueva:""
            }
        },
        methods:{
            nuevaSerie(){
                this.series.push(this.serieNueva);
            }
        }
    }
</script>

<style>
    #lista{
        display: inline;
        border: solid orange 1px;
        background-color: aquamarine;
        color:chocolate;
        margin: 5px;
        justify-content: center;
    }
</style>