import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Question, NewQuestion } from '@/types/exam'
import QuestionService from '@/services/QuestionService'

export const useQuestionStore = defineStore('question', () => {
    const questions = ref<Question[]>([])
    const isLoaded = ref(false)

    async function loadQuestions() {
        try {
            const response = await QuestionService.getQuestions()
            questions.value = response.data
            isLoaded.value = true
        } catch (error) {
            console.log(error)
        }
    }

    function getQuestionsByLevel(levelId: number): Question[] {
        return questions.value.filter((question) => question.level.id === levelId)
    }

    async function addQuestion(payload: NewQuestion) {
        const response = await QuestionService.createQuestion(payload)
        questions.value.push(response.data)
    }

    async function updateQuestion(id: number, payload: NewQuestion) {
        const response = await QuestionService.updateQuestion(id, payload)
        const index = questions.value.findIndex((question) => question.id === id)
        if (index !== -1) {
            questions.value[index] = response.data
        }
    }

    async function removeQuestion(id: number) {
        await QuestionService.deleteQuestion(id)
        questions.value = questions.value.filter((question) => question.id !== id)
    }

    return {
        questions,
        isLoaded,
        loadQuestions,
        getQuestionsByLevel,
        addQuestion,
        updateQuestion,
        removeQuestion,
    }
})