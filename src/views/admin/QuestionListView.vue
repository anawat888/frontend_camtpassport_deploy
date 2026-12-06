<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuestionStore } from '@/stores/question'
import LevelService from '@/services/LevelService'
import QuestionCard from '@/components/QuestionCard.vue'
import QuestionForm from '@/components/QuestionForm.vue'
import type { NewQuestion, Question } from '@/types/exam'
import type { LevelDTO } from '@/types/level'

const route = useRoute()
const router = useRouter()
const questionStore = useQuestionStore()

// level มาจาก backend ผ่าน LevelService (เหมือนหน้า level อื่นๆ) ไม่ใช้ level store ที่ยังเป็น mock
const levels = ref<LevelDTO[]>([])
const isLoading = ref(false)
const errorMessage = ref('')
const level = ref((route.query.level as string) || '')
const editingQuestion = ref<Question | null>(null)

onMounted(async () => {
  isLoading.value = true
  try {
    const response = await LevelService.getLevels()
    levels.value = response.data
    if (!questionStore.isLoaded) {
      await questionStore.loadQuestions()
    }
  } catch {
    errorMessage.value = 'Cannot load questions. Please try again later.'
  } finally {
    isLoading.value = false
  }
})

function updateFilter() {
  const query: Record<string, string> = {}
  if (level.value) {
    query.level = level.value
  }
  router.push({ query })
}

const filteredQuestions = computed(() => {
  const levelId = route.query.level
  if (!levelId) {
    return questionStore.questions
  }
  return questionStore.getQuestionsByLevel(Number(levelId))
})

// ฟอร์มเดียวใช้ทั้งเพิ่มและแก้ไข ตัดสินจาก editingQuestion
async function handleSubmit(payload: NewQuestion) {
  errorMessage.value = ''
  try {
    if (editingQuestion.value) {
      await questionStore.updateQuestion(editingQuestion.value.id, payload)
      editingQuestion.value = null
    } else {
      await questionStore.addQuestion(payload)
    }
  } catch {
    errorMessage.value = editingQuestion.value
      ? 'Cannot update the question. Please try again.'
      : 'Cannot add the question. Please try again.'
  }
}

function startEdit(question: Question) {
  errorMessage.value = ''
  editingQuestion.value = question
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function removeQuestion(id: number) {
  if (!window.confirm('Delete this question?')) {
    return
  }
  errorMessage.value = ''
  try {
    await questionStore.removeQuestion(id)
    if (editingQuestion.value?.id === id) {
      editingQuestion.value = null
    }
  } catch {
    errorMessage.value = 'Cannot delete the question. Please try again.'
  }
}
</script>

<template>
  <div class="px-10 pt-3">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-white text-2xl">Question</h1>
      <div class="text-zinc-400">Question: {{ filteredQuestions.length }}</div>
    </div>

    <select
      v-model="level"
      @change="updateFilter"
      class="w-48 border bg-zinc-900 border-zinc-700 px-3 py-2 text-white rounded-xl hover:border-zinc-500 mb-4"
    >
      <option value="">All Levels</option>
      <option v-for="lv in levels" :key="lv.id" :value="lv.id">{{ lv.name }}</option>
    </select>

    <QuestionForm
      :levels="levels"
      :question="editingQuestion"
      @submit="handleSubmit"
      @cancel="editingQuestion = null"
    ></QuestionForm>

    <p v-if="errorMessage" class="text-red-400 text-sm mb-4">{{ errorMessage }}</p>

    <div class="space-y-1">
      <p v-if="isLoading" class="text-zinc-500 text-center py-10">Loading...</p>
      <p v-else-if="filteredQuestions.length === 0" class="text-zinc-500 text-center py-10">
        No questions
      </p>
      <template v-else>
        <QuestionCard
          v-for="q in filteredQuestions"
          :key="q.id"
          :question="q"
          class="mb-5"
          @edit="startEdit"
          @delete="removeQuestion"
        />
      </template>
    </div>
  </div>
</template>