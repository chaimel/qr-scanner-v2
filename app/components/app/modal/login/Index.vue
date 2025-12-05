<template>
    <div class="modal modal--active">
        <div class="modal__overlay" @click="$emit('close')"></div>
        <div class="modal__container">
            <div class="modal__header">
                Login Form
            </div>
            <div class="modal__body">
                <div class="form">
                    <div class="field">
                        <input type="text" placeholder="Username/Email" v-model="credentials.email"/>
                    </div>
                    <div class="field">
                        <input type="password" placeholder="Password" v-model="credentials.password"/>
                    </div>
                    <div class="field">
                        <button type="button" @click="handleLogin">Login</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import { ref, reactive } from 'vue'; 
import { useAuthStore } from '@/stores/auth'; // <-- IMPORT THE AUTH STORE
// Initialize the store
const authStore = useAuthStore(); // <-- USE THE AUTH STORE


const credentials = reactive({
    email: 'admin@example.com',
    password: 'password123'
});


/**
 * Handles the login form submission.
 * Sends credentials to the Nitro server API route.
 */
async function handleLogin() {
    // loading.value = true;
    // error.value = null;
    let response = null
    try {
        response = await $fetch('/api/login', {
            method: 'POST',
            body: credentials,
        });
        
        console.log('Login successful:', response);
        authStore.setUser(response.user); 
        // Notify the parent component of success and close the modal
        // emit('loginSuccess', response.user); 
        // emit('close'); 
        

    } catch (e) {
        // Display error message from the server
        // error.value = e.data?.statusMessage || 'Invalid credentials or connection error.';
        console.error('Login failed:', e);
    } finally {
        // loading.value = false;
        console.log('Login successful:','finally', response);
    }
}
</script>
<style lang="scss" scoped>
.modal{
    &__body{
        
    }
}
</style>