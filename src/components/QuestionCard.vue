<script setup lang="ts">
import type { Question } from '@/types/exam'

defineProps<{
  question: Question
}>()

defineEmits<{
  (e: 'edit', question: Question): void
  (e: 'delete', id: number): void
}>()
</script>

<template>
  <div class="bg-zinc-900 border border-zinc-800 rounded-xl p-2 text-white">
    <div class="flex justify-between items-start gap-3 mb-2">
      <div class="font-medium">{{ question.question }}</div>
      <div class="flex gap-2 shrink-0">
        <button
          class="px-3 py-1 bg-blue-600 text-white text-sm hover:bg-blue-500 font-medium rounded-xl"
          @click="$emit('edit', question)"
        >
          Edit
        </button>
        <button
          class="px-3 py-1 bg-red-600 text-white text-sm hover:bg-red-500 font-medium rounded-xl"
          @click="$emit('delete', question.id)"
        >
          Delete
        </button>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-2">
      <div
        v-for="(choice, index) in question.choices"
        :key="index"
        class="border px-3 py-1.5"
        :class="
          choice === question.correctAnswer
            ? 'border-green-500 text-green-400'
            : 'border-zinc-700 text-zinc-300'
        "
      >
        {{ choice }}
      </div>
    </div>
  </div>
</template>