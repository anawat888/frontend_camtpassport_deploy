import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { ExamAttempt } from '@/types/history'
import type { LevelRef } from '@/types/exam'
import ExamService from '@/services/ExamService'

export const useHistoryStore = defineStore('history', () => {
  // ประวัติสอบของ user ที่ login อยู่ (backend ส่งเรียงจากใหม่ไปเก่า)
  const attempts = ref<ExamAttempt[]>([])
  const isLoaded = ref(false)

  // โหลดใหม่ทุกครั้งที่เปิดหน้า เพื่อให้เห็นผลสอบล่าสุดทันที
  async function loadHistory() {
    const response = await ExamService.getHistory()
    attempts.value = response.data
    isLoaded.value = true
  }

  // เรียกตอน logout กันข้อมูลของคนก่อนค้างอยู่
  function clearHistory() {
    attempts.value = []
    isLoaded.value = false
  }

  // badge = level ที่เคยสอบผ่าน (หนึ่ง level ได้หนึ่ง badge) เรียงตามเลข level
  const badges = computed<LevelRef[]>(() => {
    const passedLevels = new Map<number, LevelRef>()
    for (const attempt of attempts.value) {
      if (attempt.passed && !passedLevels.has(attempt.level.id)) {
        passedLevels.set(attempt.level.id, attempt.level)
      }
    }
    return [...passedLevels.values()].sort((a, b) => a.id - b.id)
  })

  return { attempts, isLoaded, loadHistory, clearHistory, badges }
})
