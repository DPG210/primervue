<template>
    <div>
        <h2 style="color:green">{{mensaje}}</h2>
        <button @click="cambiarMensaje()">Y que toca?</button>
    </div>
</template>

<script>
    export default{
        name:"CicloVida",
        data(){
            return{mensaje:"Hoy es viernes y el cuerpo esta cansado"
            }
        },
        methods:{
            //AQUI INCLUIMOS NUESTRO METODOS PERSONALIZADOS
            cambiarMensaje(){
                //PARA ACCEDER A LAS VARIABLES DE data() DEL COMPONENT
                // DEBEMOS UTILIZAR LA PALABRA this
                this.mensaje="Hoy se duerme!!!";
            }
        },
        mounted(){
            console.log("Component mounted");
        },
        created(){
            console.log("Component created");
        },
        updated(){
            console.log("Component update");
        },
        unmounted(){
            console.log("Component unmounted");
        }

    }
</script>

<style>

</style>