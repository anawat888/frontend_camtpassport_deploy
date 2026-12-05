<script setup lang="ts">
import { useUserStore } from '@/stores/user'
import UserProfileCard from '@/components/UserProfileCard.vue'
import AdminUserService from '@/services/AdminUserService'
const userStore = useUserStore()

function toggleStatus(id: number,){
  const user = userStore.currentUser
  if (user === null){
    return
  }
  const active = user.status === 'Inactive'
  AdminUserService.updateStatus(id, active).then((response) => {
    userStore.setCurrentUser(response.data)
  })
}
</script>

<template>
  <UserProfileCard v-if="userStore.currentUser" :user="userStore.currentUser" :level-label="userStore.levelLabel" :show-status-toggle="true" @toggle-status="toggleStatus"/>
</template>
