<script setup lang="ts">
import type { ExamAttempt } from '@/types/history'

// รับข้อมูลผ่าน props
// ใช้ได้ทั้งหน้า profile ของ user และหน้า user detail ของ admin
defineProps<{
  attempts: ExamAttempt[]
  emptyText?: string
}>()

function formatDateTime(value: string): string {
  const [datePart, timePart] = value.split('T')
  if (!datePart || !timePart) {
    return value
  }
  const [year, month, day] = datePart.split('-')
  return `${day}/${month}/${year} ${timePart.slice(0, 5)} น.`
}
</script>

<template>
  <div>
    <div class="overflow-x-auto rounded-xl border border-zinc-800">
      <table class="w-full min-w-[520px]">
        <thead class="bg-zinc-950">
        <tr>
          <th class="px-4 py-3 text-left text-sm font-medium text-zinc-400">Level</th>
          <th class="px-4 py-3 text-left text-sm font-medium text-zinc-400">Score</th>
          <th class="px-4 py-3 text-left text-sm font-medium text-zinc-400">Result</th>
          <th class="px-4 py-3 text-left text-sm font-medium text-zinc-400">Date</th>
        </tr>
        </thead>
        <tbody class="divide-y divide-zinc-800 bg-zinc-900/80">
        <tr v-for="attempt in attempts" :key="attempt.id">
          <td class="px-4 py-3 text-zinc-100">{{ attempt.level.name }}</td>
          <td class="px-4 py-3 text-zinc-100">{{ attempt.score }}%</td>
          <td
            class="px-4 py-3 font-medium"
            :class="attempt.passed ? 'text-green-400' : 'text-red-400'"
          >
            {{ attempt.passed ? 'Pass' : 'Fail' }}
          </td>
          <td class="px-4 py-3 text-zinc-400">{{ formatDateTime(attempt.attemptedAt) }}</td>
        </tr>
        </tbody>
      </table>
    </div>

    <p v-if="attempts.length === 0" class="mt-4 text-zinc-500">
      {{ emptyText ?? 'No exam attempt yet.' }}
    </p>
  </div>
</template>
