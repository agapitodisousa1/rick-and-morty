<template>
    <section>
        <h1>Iniciar sesión</h1>
        <form @submit.prevent="iniciarSesion">
        <div>
            <label for="email">Email:</label>
            <input type="email" placeholder="ejemplo@tuemail.com" id="email" v-model="email" required />
        </div>

        <div>
            <label for="pass">Contraseña</label>
            <input
            type="password"
            placeholder="Minimo 6 caracteres"
            id="pass"
            v-model="password"
            required
            />
        </div>

        <p v-if="error">{{ error }}</p>
        <p v-if="exito">{{ exito }}</p>

        <button type="submit" :disabled="cargando">
            {{ cargando ? 'Accediendo...' : 'Iniciar sesión' }}
        </button>
        </form>
    </section>
</template>

<script setup>
    import { login, enviarEmailVerificacion } from '@/servicios/autenticacion.js'
    import { ref } from 'vue'
    import { useRouter } from 'vue-router'

    const router = useRouter()
    const email = ref('')
    const password = ref('')
    const error = ref('')
    const exito = ref('')
    const cargando = ref(false)

    const iniciarSesion = async () => {
    error.value = ''
    exito.value = ''
    cargando.value = true
    const resultado = await login(email.value, password.value)
    const usuario = resultado.usuario.user
    const respuestaEmail = await enviarEmailVerificacion(usuario)
    if(respuestaEmail.ok){
        exito.value = "Email verificado"   
    }
    cargando.value = false
    if (resultado.ok) {
        exito.value = `¡Yes! ${email.value} sesión iniciada.`
        setTimeout(() => {
        router.push('/personajes')
        }, 500)
        
    } else {
        error.value = `¡Oh no! Error`
    }
    }

</script>

<style>

</style>    