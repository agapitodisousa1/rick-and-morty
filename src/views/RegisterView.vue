<template>
    <section>
        <h1>Registro</h1>
        <form @submit.prevent="registrarUsuario">
            <div>
                <label for="email">Email:</label>
                <input type="email" placeholder="ejemplo@tuemail.com" id="email" v-model="email" required>
            </div>

            <div>
                <label for="pass">Contraseña</label>
                <input type="password" placeholder="Minimo 6 caracteres" id="pass" v-model="password" required>
            </div>

            <div>
                <label for="confirmpass">Confirmar contraseña</label>
                <input type="password" placeholder="Minimo 6 caracteres" id="confirmpass" v-model="confirmPassword" required>
            </div>

            <p v-if="error">{{ error }}</p>
            <p v-if="exito">{{ exito }}</p>

            <button type="submit" :disabled="cargando">{{ cargando ? 'Creando usuario...' : 'Registrar usuario'  }}</button>
        </form>
   
    </section>
</template>

<script setup>
    import { ref, computed } from 'vue'
    import { registrar, enviarEmailVerificacion } from '@/servicios/autenticacion.js';
    import { useRouter } from 'vue-router';
    const router = useRouter()
    const email = ref('')
    const password = ref('')
    const confirmPassword = ref('')
    const error = ref('')
    const exito = ref('')
    const cargando = ref(false)

    const coinciden = computed( () =>  {
        return password.value === confirmPassword.value
    })

    const registrarUsuario = async () => {
        error.value = ''
        exito.value = ''
        if(!coinciden.value){
            error.value  = "Las contraseñas no coinciden"
            return 
        }
        cargando.value = true
        const resultado = await registrar(email.value, password.value)
        cargando.value = false
        if(resultado.ok){
            exito.value = `¡Yes! ${email.value} creado exitosamente.`
            email.value = ''
            password.value = ''
            confirmPassword.value = ''
            router.push("/login")
        }else{
            error.value = `¡Oh no! Error ${resultado.error}`            // limpiar el formulario
            email.value = ''
            password.value = ''
            confirmPassword.value = ''
        }
    } 
    

    

</script>

<style>

</style>