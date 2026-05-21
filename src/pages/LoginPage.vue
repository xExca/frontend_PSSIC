<script setup lang="ts">
import { reactive, ref } from 'vue';
import InputField from '../components/InputField.vue';
import { useThemeStore } from '../store/themeStore';
import { RouterLink, useRouter } from 'vue-router';
import { useAuthStore } from '../store/useAuthStore';
import type { LoginPayload } from '../types/Users';
import VueRecaptcha from 'vue3-recaptcha2'

const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY as string
const themeStore = useThemeStore()
const authStore = useAuthStore();
const router = useRouter();

const payload = reactive<LoginPayload>({
  username: '',
  password: '',
  captchaToken: '',
})

const isLoading = ref<boolean>(false);
const error = ref<string>('')
const errors = ref<Record<string, string[]>>({})
const captchaError = ref<string>('')
  const recaptchaRef = ref<InstanceType<typeof VueRecaptcha> | null>(null)


const handleLogin = async () => {
  if (!payload.captchaToken) {
    captchaError.value = 'Please complete the captcha.'
    return
  }

  error.value = ''
  errors.value = {}
  isLoading.value = true

  try {
    await authStore.login(payload) 
    router.push('/users')
  } catch (err: any) {
    if (err.response?.data?.errors) {
      errors.value = err.response.data.errors
    } else {
      error.value = err.response?.data?.message ?? 'Something went wrong.'
    }
    recaptchaRef.value?.reset()
    payload.captchaToken = ''
  } finally {
    isLoading.value = false
  }
}

const onCaptchaVerify = (token: string) => {
  payload.captchaToken = token
  captchaError.value = ''
}

const onCaptchaExpire = () => {
  payload.captchaToken = ''
}
</script>

<template>
  <div class="flex items-center justify-center min-h-[calc(100vh-70px)] w-full">
    <div class="w-full max-w-md rounded-2xl shadow-2xl p-8 transition-colors duration-300"
      :class="themeStore.isDark ? 'bg-neutral-800 text-neutral-200' : 'bg-white text-neutral-900'">

      <div class="mb-8">
        <h1 class="text-2xl font-bold">Login to your account</h1>
      </div>

      <div class="flex flex-col gap-5">
        <form method="POST" @submit.prevent="handleLogin" class="flex flex-col gap-3">
          <div>
            <InputField label="Username" placeholder="e.g,. oAustral" v-model="payload.username" />
            <p v-if="errors.Username" class="text-red-500 text-xs mt-2">
              {{ errors.Username[0] }}
            </p>
          </div>
          <div>
            <InputField label="Password" placeholder="Must have at least 8 character" autocomplete="new-password" type="password" v-model="payload.password" />
            <p v-if="errors.Password" class="text-red-500 text-xs">
              {{ errors.Password[0] }}
            </p>
            <p v-if="error" class="text-red-500 text-xs mt-2">{{ error }}</p>
          </div>
          <div class="flex flex-col space-y-3">
            <div class="flex flex-col space-y-2 justify-center items-center">
              <VueRecaptcha
                ref="recaptchaRef"
                :sitekey="siteKey"
                @verify="onCaptchaVerify"
                @expire="onCaptchaExpire"
              />
              <p v-if="captchaError" class="text-red-500 text-xs mt-1">{{ captchaError }}</p>
            </div>
            <button
              type="submit"
              :disabled="isLoading"
              class="cursor-pointer w-full py-2.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm transition mt-2 disabled:opacity-50 disabled:cursor-not-allowed">
              {{ isLoading ? 'Logging in...' : 'Login' }}
            </button>
            <div class="flex justify-center items-center">
              <span>Don't have any account yet?
                <RouterLink to="/register" class="text-sky-400 underline hover:text-sky-500">Register here</RouterLink>
              </span>
            </div>
            
          </div>
        </form>
      </div>
    </div>
  </div>
</template>