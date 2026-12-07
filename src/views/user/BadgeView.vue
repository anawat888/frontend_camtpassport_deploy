<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useHistoryStore } from '@/stores/history'

const authStore = useAuthStore()
const historyStore = useHistoryStore()

const isLoading = ref(true)
const errorMessage = ref('')

onMounted(async () => {
  try {
    await historyStore.loadHistory()
  } catch {
    errorMessage.value = 'Cannot load your badges. Please try again later.'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div v-if="authStore.currentUser">
    <h1 class="mb-1 text-xl font-semibold text-white">Received Badges</h1>
    <p class="mb-5 text-sm text-zinc-500">Receive one badge each time you pass a level.</p>

    <p v-if="isLoading" class="text-zinc-500">Loading...</p>
    <p v-else-if="errorMessage" class="text-red-400">{{ errorMessage }}</p>

    <template v-else>
      <div class="grid gap-3 sm:grid-cols-3">
        <article
          v-for="badge in historyStore.badges"
          :key="badge.id"
          class="rounded-xl border border-zinc-800 bg-zinc-900/80 p-5 text-center"
        >
          <div
            class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white"
          >
            L{{ badge.id }}
          </div>
          <h2 class="mt-3 font-medium text-zinc-100">{{ badge.name }}</h2>
          <p class="mt-1 text-xs text-zinc-500">Passed the exam</p>
        </article>
      </div>

      <p v-if="historyStore.badges.length === 0" class="text-zinc-500">
        No badge yet — Pass the first level to earn your first badge.
      </p>
    </template>
  </div>
</template>