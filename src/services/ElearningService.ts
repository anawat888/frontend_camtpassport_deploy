import apiClient from './AxiosClient'
import type { AxiosResponse } from 'axios'
import type { ElearningContent } from '@/types/elearning'

export default {
  // เนื้อหาของ level ปัจจุบันของ user ที่ login อยู่ (Level 3 และ 4 ตอนนี้คืน [])
  getContents(): Promise<AxiosResponse<ElearningContent[]>> {
    return apiClient.get<ElearningContent[]>('/api/v1/user/elearning')
  },
}