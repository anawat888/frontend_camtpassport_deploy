<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useHistoryStore } from '@/stores/history'
import ExamHistoryTable from '@/components/ExamHistoryTable.vue'

const authStore = useAuthStore()
const historyStore = useHistoryStore()

const isLoading = ref(true)
const errorMessage = ref('')

onMounted(async () => {
  try {
    await historyStore.loadHistory()
  } catch {
    errorMessage.value = 'Cannot load the exam history. Please try again later.'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div v-if="authStore.currentUser">
    <h1 class="mb-1 text-xl font-semibold text-white">Exam History</h1>
    <p class="mb-5 text-sm text-zinc-500">Total {{ historyStore.attempts.length }} attempts</p>

    <p v-if="isLoading" class="text-zinc-500">Loading...</p>
    <p v-else-if="errorMessage" class="text-red-400">{{ errorMessage }}</p>
    <ExamHistoryTable v-else :attempts="historyStore.attempts" />
  </div>
</template>