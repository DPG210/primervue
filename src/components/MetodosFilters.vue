<template>
    <div>
        <h1>Metodos filters</h1>
        <ul>
            <li v-for="num in numeros" :key="num">
                Numero:{{num}},
                Doble:{{$filters.getNumeroDoble(num)}}
            </li>
        </ul>
        <ul>
            <li v-for="nombre in nombres" :key="nombre">
                 {{$filters.mayuscula(nombre)}}
            </li>
        </ul>
    </div>
</template>

<script>
export default {
    name:"MetodosFilters",
    data(){
        return{
            numeros:[55,21,33,44,10],
            nombres:["Diego","Silvia","Manolo","Mbappe"]
        }
    }
}
</script>

<style>

</style>