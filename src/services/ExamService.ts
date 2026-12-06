import apiClient from './AxiosClient'
import type { AxiosResponse } from 'axios'
import type { ExamQuestion, ExamResult, ExamSubmit } from '@/types/exam'
import type { ExamAttempt } from '@/types/history'

export default {
  // ข้อสอบของ level ปัจจุบันของ user ที่ login อยู่
  getExam(): Promise<AxiosResponse<ExamQuestion[]>> {
    return apiClient.get<ExamQuestion[]>('/api/v1/user/exam')
  },

  // backend ตรวจคะแนน บันทึก attempt และอัปเกรด level ให้เองในครั้งเดียว
  submitExam(submit: ExamSubmit): Promise<AxiosResponse<ExamResult>> {
    return apiClient.post<ExamResult>('/api/v1/user/exam', submit)
  },

  getHistory(): Promise<AxiosResponse<ExamAttempt[]>> {
    return apiClient.get<ExamAttempt[]>('/api/v1/user/exam-history')
  },
  getUserHistory(userId: number): Promise<AxiosResponse<ExamAttempt[]>> {
    return apiClient.get<ExamAttempt[]>('/admin/users/' + userId + '/exam-history')
  },
}
