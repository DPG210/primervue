<template>
    <div>
        <label>Numero</label><br>
        <input type="numero" v-model="numero">
        <button @click="generarRandom()">Generar Numero</button>
        <h3 v-if="numero%2==0">PAR</h3>
        <h3 v-else>IMPAR</h3>
    </div>
</template>

<script>
    export default{
        name:"ParImpar",
        data(){
            return{
                numero:0,
            }
        },
        methods:{
            generarRandom(){
                this.numero=parseInt((Math.random()*100)+1);
            }
        }
    }
</script>