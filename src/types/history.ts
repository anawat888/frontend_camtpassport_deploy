import type { LevelRef } from '@/types/exam'
export interface ExamAttempt {
  id: number
  level: LevelRef
  score: number
  passed: boolean
  attemptedAt: string
}