import { defineStore } from "pinia";
import type { LoginPayload, RegisterPayload, User } from "../types/Users";
import api from "../api/axios";

export const useAuthStore = defineStore('authStore', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null') as User | null,
    token: localStorage.getItem('token') as string | null
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
    fullName: (state) => {
      if(!state.user){
        return null
      }
      return `${state.user.firstname} ${state.user.lastname}` 
    }
  },
  actions: {
    async register(payload:RegisterPayload) {
      await api.post('/auth/register', payload)
    },
    async login(payload: LoginPayload) {
      const response = await api.post('/auth/login', payload);
      this.token = response.data.token;
      this.user = response.data.user;
      localStorage.setItem('token', this.token!);
      localStorage.setItem('user', JSON.stringify(this.user));
    },
    async logout(){
      try {
        await api.post('/auth/logout')
      } catch{
        console.error('Logout request fail');
      } finally {
        this.token = null;
        this.user = null;
        this.user = null
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
  }
})