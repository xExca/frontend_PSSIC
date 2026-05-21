import { defineStore } from "pinia"; 
import api from '../api/axios';
import type { GetUserResponse, User } from "../types/Users";


export const useUserStore = defineStore('userStore', {
  state: () => ({
    users: [] as User[],
    totalCount: 0,
    totalPages: 0,
    currentPage: 1,
    pageSize: 10,
  }),
  actions: {
    async getUsers(page = 1, pageSize = 10) {
      const response = await api.get<GetUserResponse>('/users', {
        params: { page, pageSize }
      })
      this.users = response.data.data
      this.totalCount = response.data.totalCount
      this.totalPages = response.data.totalPages
      this.currentPage = response.data.currentPage
      this.pageSize = response.data.pageSize
    }
  }
})