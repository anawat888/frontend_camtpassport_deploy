import apiClient from './AxiosClient'
import type { AxiosResponse } from 'axios'
import type { LevelBenefitDTO, LevelDTO, LevelServiceItemDTO } from '@/types/level'

const BASE = '/admin'

export default {
  getLevels(): Promise<AxiosResponse<LevelDTO[]>> {
    return apiClient.get<LevelDTO[]>(BASE + '/levels')
  },

  getLevel(id: number): Promise<AxiosResponse<LevelDTO>> {
    return apiClient.get<LevelDTO>(BASE + '/levels/' + id)
  },

  // ฝั่ง user: level ปัจจุบันของตัวเองพร้อม benefits และ services (ไม่อยู่ใต้ /admin)
  getMyLevel(): Promise<AxiosResponse<LevelDTO>> {
    return apiClient.get<LevelDTO>('/api/v1/user/level')
  },

  updateLevel(level: LevelDTO): Promise<AxiosResponse<LevelDTO>> {
    return apiClient.put<LevelDTO>(BASE + '/levels/' + level.id, level)
  },

  addBenefit(
    levelId: number,
    title: string,
    description: string,
  ): Promise<AxiosResponse<LevelBenefitDTO>> {
    return apiClient.post<LevelBenefitDTO>(BASE + '/levels/' + levelId + '/benefits', {
      title,
      description,
    })
  },

  updateBenefit(benefit: LevelBenefitDTO): Promise<AxiosResponse<LevelBenefitDTO>> {
    return apiClient.put<LevelBenefitDTO>(BASE + '/benefits/' + benefit.id, benefit)
  },

  deleteBenefit(id: number): Promise<AxiosResponse<void>> {
    return apiClient.delete<void>(BASE + '/benefits/' + id)
  },

  addServiceItem(
    levelId: number,
    name: string,
    description: string,
  ): Promise<AxiosResponse<LevelServiceItemDTO>> {
    return apiClient.post<LevelServiceItemDTO>(BASE + '/levels/' + levelId + '/services', {
      name,
      description,
    })
  },

  updateServiceItem(serviceItem: LevelServiceItemDTO): Promise<AxiosResponse<LevelServiceItemDTO>> {
    return apiClient.put<LevelServiceItemDTO>(BASE + '/services/' + serviceItem.id, serviceItem)
  },

  deleteServiceItem(id: number): Promise<AxiosResponse<void>> {
    return apiClient.delete<void>(BASE + '/services/' + id)
  },
}