<script setup lang="ts">
  import { reactive, ref } from 'vue';
  import InputField from '../components/InputField.vue';
  import { useThemeStore } from '../store/themeStore';
  import { RouterLink, useRouter } from 'vue-router';
import type { RegisterPayload } from '../types/Users';
import { useAuthStore } from '../store/useAuthStore';
  const themeStore = useThemeStore()
  const authStore = useAuthStore();
  const router = useRouter();

  const payload = reactive<RegisterPayload>({
    firstname: '',
    lastname: '',
    username: '',
    password: '',
    password_confirmation: '',
  });

  const error = ref<string>('');
  const userExists = ref<string>('');
  const errors = ref<Record<string, string>>({});
  const isLoading = ref<boolean>(false)
  

  const handleRegister = async () => {
    error.value = '';
    errors.value = {};
    isLoading.value = true

    try{
      await authStore.register(payload)
      router.push('/login')
    } catch(err: any) {
      if (err.response?.data?.errors) {
        errors.value = err.response.data.errors
      } else {

        if(err.response.data.userExists) {
          userExists.value = err.response.data.userExists;
          return 
        }
        error.value = err.response?.data?.message ?? 'Something went wrong.'
      }
    } finally {
      isLoading.value = false;
    }
  }
</script>

<template>
  <div class="flex items-center justify-center min-h-[calc(100vh-70px)] w-full">

    <div class="w-full max-w-md rounded-2xl shadow-2xl p-8 transition-colors duration-300"
      :class="themeStore.isDark ? 'bg-neutral-800 text-neutral-200' : 'bg-white text-neutral-900'">

      <div class="mb-8">
        <h1 class="text-2xl font-bold">Register an account</h1>
      </div>

      <div class="flex flex-col space-y-4">
        <div class="flex space-x-3">
          <div class="flex flex-col space-y-2">
            <InputField label="Firstname" placeholder="e.g Niño" v-model="payload.firstname" />
            <p v-if="errors.Firstname" class="text-red-500 text-xs">
              {{ errors.Firstname[0] }}
            </p>
          </div>
          <div class="flex flex-col space-y-2">
            <InputField label="Lastname" placeholder="e.g Austral" v-model="payload.lastname" />
            <p v-if="errors.Lastname" class="text-red-500 text-xs">
              {{ errors.Lastname[0] }}
            </p>
          </div>
        </div>
        <div class="flex flex-col space-y-2">
          <InputField label="Username" placeholder="e.g., oAustral" v-model="payload.username" />
          <p v-if="errors.Username" class="text-red-500 text-xs">
            {{ errors.Username[0] }}
          </p>
          <p v-if="userExists" class="text-red-500 text-xs">
          {{ userExists }}
          </p>
        </div>
        <div class="flex flex-col space-y-2">
          <InputField label="Password" placeholder="Must have at least 8 character" autocomplete="new-password" type="password" v-model="payload.password" />
          <p v-if="errors.Password" class="text-red-500 text-xs">
            {{ errors.Password[0] }}
          </p>
        </div>
        <div>
          <InputField label="Confirm Password" placeholder="Repeat the password" autocomplete="new-password" type="password" v-model="payload.password_confirmation" />
          <p v-if="errors.Password_Confirmation" class="text-red-500 text-xs">
          {{ errors.Password_Confirmation[0] }}
          </p>
          <p v-if="error" class="text-red-500 text-xs mt-2">{{ error }}</p>
        </div>
        <div class="flex flex-col space-y-3">
          <button
            @click="handleRegister"
            class="w-full py-2.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm transition">
            Register
          </button>
        <div class="flex justify-center items-center">
          <span>Already have an Account? <RouterLink to="/login" class="text-sky-400 underline underline-offset-2 hover:text-sky-500">Login here</RouterLink></span>
        </div>
        </div>
      </div>
    </div>
  </div>
  
</template>