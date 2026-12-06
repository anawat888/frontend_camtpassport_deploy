import apiClient from './AxiosClient'
import type { AxiosResponse } from 'axios'
import type { LevelBenefitDTO, LevelDTO, LevelServiceItemDTO } from '@/types/level'

const BASE = '/api/v1/admin'

export default {
  getLevels(): Promise<AxiosResponse<LevelDTO[]>> {
    return apiClient.get<LevelDTO[]>(BASE + '/levels')
  },

  getLevel(id: number): Promise<AxiosResponse<LevelDTO>> {
    return apiClient.get<LevelDTO>(BASE + '/levels/' + id)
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

  deleteBenefit(id: number): Promise<AxiosResponse<string>> {
    return apiClient.delete<string>(BASE + '/benefits/' + id)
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

  deleteServiceItem(id: number): Promise<AxiosResponse<string>> {
    return apiClient.delete<string>(BASE + '/services/' + id)
  },
}