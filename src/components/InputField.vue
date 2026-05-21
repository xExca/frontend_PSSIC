<script setup lang="ts">
import { ref } from 'vue';
import { useThemeStore } from '../store/themeStore';


defineProps<{
  label: string
  type?: string
  placeholder?: string
  modelValue?: string
  autocomplete?: string
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()

const themeStore = useThemeStore()
const showPassword = ref(false)
</script>
<template>
  <div class="flex flex-col gap-2">
    <label class="text-sm font-semibold"
      :class="themeStore.isDark ? 'text-neutral-200' : 'text-neutral-800'">
      {{ label }}
    </label>
    <div class="relative">
      <input
        :autocomplete="autocomplete ?? 'off'"
        :type="type === 'password' ? (showPassword ? 'text' : 'password') : type ?? 'text'"
        :placeholder="placeholder"
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        class="w-full px-4 py-2.5 rounded-lg text-sm outline-none border transition pr-10"
        :class="themeStore.isDark
          ? 'bg-neutral-800 border-neutral-700 text-neutral-200 placeholder:text-neutral-500 focus:border-sky-500'
          : 'bg-white border-neutral-300 text-neutral-900 placeholder:text-neutral-400 focus:border-sky-500'" />

      <button
        v-if="type === 'password'"
        type="button"
        @click="showPassword = !showPassword"
        class="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition">
        <span :class="showPassword ? 'mdi mdi-eye-off' : 'mdi mdi-eye'" class="text-lg"></span>
      </button>
    </div>
  </div>
</template>
