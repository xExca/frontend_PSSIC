<script setup lang="ts">
import { onMounted } from 'vue';
import { useThemeStore } from '../store/themeStore'
import { useUserStore } from '../store/useUserStore';

const themeStore = useThemeStore()
const userStore = useUserStore();

onMounted(async () => {
  await userStore.getUsers();
})

const handlePageChange = async (page: number) => {
  await userStore.getUsers(page, userStore.pageSize)
}

const handlePageSizeChange = async (pageSize: string) => {
  await userStore.getUsers(1, Number(pageSize))
}

</script>

<template>
  <div class="w-full">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">Users</h1>
    </div>

    <div class="rounded-xl overflow-hidden border transition-colors duration-300"
      :class="themeStore.isDark ? 'border-neutral-700' : 'border-neutral-200'">
      <div class="overflow-y-auto max-h-144">
        <table class="w-full text-sm table-fixed">
          <thead class="sticky top-0 z-10">
            <tr class="" 
            :class="themeStore.isDark ? 'bg-neutral-800 text-neutral-400' : 'bg-neutral-100 text-neutral-500'">
              <th class="text-left px-6 py-3 font-medium w-1/16">#</th>
              <th class="text-left px-6 py-3 font-medium w-1/4">Fullname</th>
              <th class="text-left px-6 py-3 font-medium w-1/4">Username</th>
              <th class="text-left px-6 py-3 font-medium">Password</th>
            </tr>
          </thead>
          <tbody>
            <tr 
              v-for="user in userStore.users" :key="user.id"
              class="border-t transition-colors duration-150"
              :class="themeStore.isDark ? 'border-neutral-700 hover:bg-neutral-800' : 'border-neutral-200 hover:bg-neutral-50'">
              <td class="px-6 py-4 w-1/16">{{ user.id }}</td>
              <td class="px-6 py-4 w-1/4">
                <div class="flex items-center gap-3 w-1/4">
                  {{ user.firstname }} {{ user.lastname }}
                </div>
              </td>
              <td class="px-6 py-4 text-neutral-400">{{ user.username }}</td>
              <td class="px-6 py-4">
                <div class="overflow-x-auto max-w-xs lg:max-w-xl">
                  <span class="whitespace-nowrap text-neutral-400">{{ user.password }}</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="flex justify-between items-center mt-4 text-sm"
      :class="themeStore.isDark ? 'text-neutral-400' : 'text-neutral-500'">

      <div class="flex items-center gap-3">
        <span>Showing {{ userStore.users.length }} of {{ userStore.totalCount }} users</span>
        <select
          @change="handlePageSizeChange(($event.target as HTMLSelectElement).value)"
          class="px-2 py-1 rounded-lg border text-sm outline-none transition"
          :class="themeStore.isDark
            ? 'bg-neutral-800 border-neutral-700 text-neutral-200'
            : 'bg-white border-neutral-300 text-neutral-900'">
          <option value="10" selected>10 </option>
          <option value="20">20</option>
          <option value="30">30</option>
          <option value="50">50</option>
        </select>
      </div>


      <div class="flex items-center space-x-3">
        <button
          @click="handlePageChange(userStore.currentPage - 1)"
          :disabled="userStore.currentPage === 1"
          class="w-8 h-8 flex items-center justify-center rounded-lg border transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          :class="themeStore.isDark ? 'border-neutral-700 hover:bg-neutral-600' : 'border-neutral-800 hover:bg-neutral-400'">
          <span class="mdi mdi-chevron-left"></span>
        </button>

        <span>{{ userStore.currentPage }}</span>

        <button
          @click="handlePageChange(userStore.currentPage + 1)"
          :disabled="userStore.currentPage === userStore.totalPages"
          class="w-8 h-8 flex items-center justify-center rounded-lg border transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          :class="themeStore.isDark ? 'border-neutral-700 hover:bg-neutral-600' : 'border-neutral-800 hover:bg-neutral-300'">
          <span class="mdi mdi-chevron-right"></span>
        </button>

      </div>
    </div>
  </div>
</template>