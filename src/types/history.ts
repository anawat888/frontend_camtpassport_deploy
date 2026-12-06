import type { LevelRef } from '@/types/exam'

// ตรงกับ ExamAttemptDTO ของ backend
export interface ExamAttempt {
  id: number
  level: LevelRef
  score: number
  passed: boolean
  attemptedAt: string
}
