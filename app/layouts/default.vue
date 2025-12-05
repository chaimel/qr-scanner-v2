<template>
    <div>
        <AppLayoutsHeader/>
            <NuxtPage/>
        <AppLayoutsFooter/>
    </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useAuthStore } from '~/stores/auth';

const authStore = useAuthStore();

onMounted(() => {
  // Only runs in the browser
  const storedUser = localStorage.getItem('admin_user');
  if (storedUser) authStore.user = JSON.parse(storedUser);
});
</script>

<style lang="scss" scoped>

</style>