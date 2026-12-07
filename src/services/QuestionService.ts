import apiClient from './AxiosClient'
import type { AxiosResponse } from 'axios'
import type { NewQuestion, Question } from '@/types/exam'

export default {
  getQuestions(levelId?: number): Promise<AxiosResponse<Question[]>> {
    return apiClient.get<Question[]>('/api/v1/admin/questions', {
      params: levelId ? { levelId } : undefined,
    })
  },

  createQuestion(payload: NewQuestion): Promise<AxiosResponse<Question>> {
    return apiClient.post<Question>('/api/v1/admin/questions', payload)
  },

  updateQuestion(id: number, payload: NewQuestion): Promise<AxiosResponse<Question>> {
    return apiClient.put<Question>('/api/v1/admin/questions/' + id, payload)
  },

  // backend คืน 204 ไม่มี body
  deleteQuestion(id: number): Promise<AxiosResponse<void>> {
    return apiClient.delete<void>('/api/v1/admin/questions/' + id)
  },
}
