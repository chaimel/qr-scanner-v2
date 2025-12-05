<template>
    <div>
        header
       <a href="javascript:;" @click="loginHandler" v-if="!authStore.isAdmin">Login</a>

        <AppModalLogin 
            v-if="login"
            @close="loginHandler()"
        />
    </div>
</template>

<script setup>
// In any Nuxt page or Vue component's <script setup>
import { useAuthStore } from '@/stores/auth';

// Initialize the store
const authStore = useAuthStore();

const login = ref(false);

function loginHandler(){
    login.value = !login.value
}
</script>

<style lang="scss" scoped>

</style>