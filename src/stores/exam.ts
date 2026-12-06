import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { ExamQuestion, ExamResult } from '@/types/exam'
import ExamService from '@/services/ExamService'

export const useExamStore = defineStore('exam', () => {
  const questions = ref<ExamQuestion[]>([])
  const currentIndex = ref(0)
  const userAnswers = ref<Record<number, string>>({})
  const result = ref<ExamResult | null>(null)

  // level ที่กำลังสอบ ใช้ตอนหน้าผลสอบอัปเดต auth store และตอนกด Try again
  const takenLevelId = ref<number | null>(null)
  const isResultRecorded = ref(false)

  const currentQuestion = computed(() => questions.value[currentIndex.value])
  const totalQuestion = computed(() => questions.value.length)
  const isLastQuestion = computed(() => currentIndex.value === questions.value.length - 1)

  async function loadQuestion(levelId: number) {
    questions.value = []
    currentIndex.value = 0
    userAnswers.value = {}
    result.value = null
    isResultRecorded.value = false
    takenLevelId.value = levelId

    const response = await ExamService.getExam()
    questions.value = response.data
  }

  function selectAnswer(questionId: number, choice: string) {
    userAnswers.value[questionId] = choice
  }

  function nextQuestion() {
    if (!isLastQuestion.value) {
      currentIndex.value++
    }
  }

  function previousQuestion() {
    if (currentIndex.value > 0) {
      currentIndex.value--
    }
  }

  // ส่งคำตอบให้ backend ตรวจ ผลที่ได้คือคะแนน ผ่าน/ไม่ผ่าน และอัปเกรด level แล้วหรือยัง
  async function submitExam(): Promise<ExamResult> {
    const response = await ExamService.submitExam({ answers: userAnswers.value })
    result.value = response.data
    isResultRecorded.value = false
    return response.data
  }

  function markResultRecorded() {
    isResultRecorded.value = true
  }

  return {
    questions,
    currentIndex,
    userAnswers,
    result,
    takenLevelId,
    isResultRecorded,
    markResultRecorded,
    currentQuestion,
    totalQuestion,
    isLastQuestion,
    loadQuestion,
    selectAnswer,
    nextQuestion,
    previousQuestion,
    submitExam,
  }
})