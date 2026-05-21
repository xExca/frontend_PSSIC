<script setup lang="ts">
import Navbar from '../components/Navbar.vue';
import { useThemeStore } from '../store/themeStore';

const themeStore = useThemeStore();
</script>

<template>
  <div class="w-full min-h-screen transition-colors duration-300"
    :class="themeStore.isDark ? 'bg-neutral-800 text-neutral-200' : 'bg-neutral-100 text-neutral-800'">
    <Navbar />
    <main class="flex items-center justify-center px-6">
      <RouterView />
    </main>
  </div>
</template>