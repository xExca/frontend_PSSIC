<script setup lang="ts">
  import { useRouter } from 'vue-router';
  import { useThemeStore } from '../store/themeStore'
  import { useAuthStore } from '../store/useAuthStore';

  const themeStore = useThemeStore();
  const authStore = useAuthStore();
  const router = useRouter();
  console.log(authStore.user);

  const handleLogout = async () => {
    try {
      await authStore.logout()
      router.push('/login');
    } catch (error){
      console.log('Something went wrong')
    }
  }
</script>

<template>
  <header class="py-4 px-6 md:px-12 flex justify-between items-center transition-colors duration-300"
    :class="themeStore.isDark ? 'bg-neutral-900 text-neutral-200' : 'bg-neutral-200 text-neutral-900'">

    <h1 class="text-lg md:text-xl font-bold">Onins Technical</h1>

    <div class="flex items-center space-x-4">
      <button @click="themeStore.toggleDark"
        class="w-9 h-9 flex items-center justify-center rounded-full transition"
        :class="themeStore.isDark ? 'bg-neutral-700 hover:bg-neutral-600' : 'bg-neutral-400 hover:bg-neutral-500'">
        <span v-if="themeStore.isDark" class="mdi mdi-weather-sunny text-xl text-yellow-400"></span>
        <span v-else class="mdi mdi-weather-night text-xl text-neutral-900"></span>
      </button>
      <button v-if="authStore.isAuthenticated"
        @click="handleLogout"
        class="bg-red-400 hover:bg-red-500 cursor-pointer p-2 rounded-md">
        Logout
      </button>
    </div>
  </header>
</template>