<script setup lang="ts">
import { computed, watch } from 'vue'
import { useForm, useField } from 'vee-validate'
import { questionSchema } from '@/stores/question'
import type { NewQuestion, Question } from '@/types/exam'
import type { LevelDTO } from '@/types/level'

// ถ้าส่ง question เข้ามา ฟอร์มจะเป็นโหมดแก้ไข ถ้าไม่ส่งเป็นโหมดเพิ่ม (reusable component: props + emit)
const props = defineProps<{
  levels: LevelDTO[]
  question?: Question | null
}>()

const emit = defineEmits<{
  (e: 'submit', payload: NewQuestion): void
  (e: 'cancel'): void
}>()

// useForm + useField + questionSchema
const { errors, handleSubmit, resetForm, setValues } = useForm({
  validationSchema: questionSchema,
  initialValues: {
    levelId: '' as number | '',
    question: '',
    choices: ['', '', '', ''],
    correctAnswer: '',
  },
})
const { value: levelId } = useField<number | ''>('levelId')
const { value: questionText } = useField<string>('question')
const { value: choices } = useField<string[]>('choices')
const { value: correctAnswer } = useField<string>('correctAnswer')

// error ของ choices อาจอยู่ใต้ key choices หรือ choices[0], choices[1] ... หาตัวแรกที่ขึ้นต้นด้วย choices
const choicesError = computed(() => {
  const key = Object.keys(errors.value).find((k) => k.startsWith('choices'))
  return key ? errors.value[key as keyof typeof errors.value] : ''
})

// เปลี่ยนโหมดตาม prop: มี question -> เติมค่าลงฟอร์ม, ไม่มี -> เคลียร์ฟอร์ม
watch(
  () => props.question,
  (q) => {
    if (q) {
      setValues({
        levelId: q.level.id,
        question: q.question,
        choices: [...q.choices],
        correctAnswer: q.correctAnswer,
      })
    } else {
      resetForm()
    }
  },
)

// ถ้าแก้ข้อความ choice จนเฉลยที่เลือกไว้ไม่อยู่ใน choices แล้ว ให้เคลียร์เฉลย
watch(
  choices,
  () => {
    if (correctAnswer.value && !choices.value.includes(correctAnswer.value)) {
      correctAnswer.value = ''
    }
  },
  { deep: true },
)

const onSubmit = handleSubmit((values) => {
  emit('submit', {
    levelId: Number(values.levelId),
    question: values.question,
    choices: [...values.choices],
    correctAnswer: values.correctAnswer,
  })
  // โหมดเพิ่มเคลียร์ฟอร์มเลย โหมดแก้ไขให้หน้า list เคลียร์เมื่อบันทึกสำเร็จ
  if (!props.question) {
    resetForm()
  }
})
</script>

<template>
  <form
    @submit.prevent="onSubmit"
    class="flex flex-col gap-4 w-full bg-zinc-100 p-6 mb-5 rounded-xl border border-gray-200"
  >
    <h2 class="text-lg text-gray-800 border-b border-gray-200 pb-3">
      {{ question ? 'Edit Question' : 'Add New Question' }}
    </h2>

    <div class="flex flex-col gap-1">
      <span class="text-zinc-700 font-medium">Level</span>
      <select
        class="w-full border border-zinc-400 rounded-xl px-3 py-2 text-zinc-800 outline-none"
        v-model="levelId"
      >
        <option disabled value="">Select Level</option>
        <option v-for="lv in levels" :key="lv.id" :value="lv.id">{{ lv.name }}</option>
      </select>
      <p v-if="errors.levelId" class="text-red-600 text-sm">{{ errors.levelId }}</p>
    </div>

    <div class="flex flex-col gap-1">
      <span class="text-zinc-700 font-medium">Question</span>
      <input
        class="w-full border border-zinc-400 rounded-xl px-3 py-2 text-zinc-800 outline-none"
        v-model="questionText"
        placeholder="Fill Question"
      />
      <p v-if="errors.question" class="text-red-600 text-sm">{{ errors.question }}</p>
    </div>

    <div>
      <span class="text-zinc-700 font-medium">Fill Choice of Question</span>
      <input
        class="w-full border border-zinc-400 rounded-xl px-3 py-2 mb-3 text-zinc-800 outline-none"
        v-for="(choice, index) in choices"
        :key="index"
        v-model="choices[index]"
      />
      <p v-if="choicesError" class="text-red-600 text-sm">{{ choicesError }}</p>
    </div>

    <div class="flex flex-col gap-1">
      <span class="text-zinc-700 font-medium">Correct Answer</span>
      <select
        class="w-full border border-zinc-400 rounded-xl px-3 py-2 text-zinc-800 outline-none"
        v-model="correctAnswer"
      >
        <option disabled value="">Select answer</option>
        <template v-for="(choice, index) in choices" :key="index">
          <option v-if="choice" :value="choice">{{ choice }}</option>
        </template>
      </select>
      <p v-if="errors.correctAnswer" class="text-red-600 text-sm">{{ errors.correctAnswer }}</p>
    </div>

    <div class="flex gap-3">
      <button
        class="flex-1 border border-zinc-400 rounded-xl px-3 py-2 text-zinc-800 hover:bg-blue-500 hover:text-white"
        type="submit"
      >
        {{ question ? 'Save Changes' : 'Add Question' }}
      </button>
      <button
        v-if="question"
        type="button"
        class="px-5 border border-zinc-400 rounded-xl py-2 text-zinc-800 hover:bg-zinc-300"
        @click="emit('cancel')"
      >
        Cancel
      </button>
    </div>
  </form>
</template>