import apiClient from './AxiosClient'
import type {LevelBenefitDTO, LevelDTO} from '@/types/level'
import type { AxiosResponse } from 'axios'
import type { LevelServiceItemDTO } from '@/types/level'
export default {
  getLevels(): Promise<AxiosResponse<LevelDTO[]>> {
    return apiClient.get<LevelDTO[]>('/admin/levels')
  },
  getLevel(id: number): Promise<AxiosResponse<LevelDTO>> {
    return apiClient.get<LevelDTO>('/admin/levels/' + id)
  },
  updateLevel(level: LevelDTO): Promise<AxiosResponse<LevelDTO>> {
    return apiClient.put<LevelDTO>('/admin/levels/' + level.id, level)
  },
  addBenefit(levelId: number, title: string, description: string): Promise<AxiosResponse<LevelBenefitDTO>> {
    return apiClient.post<LevelBenefitDTO>('/admin/levels/' + levelId + '/benefits' , {title, description})
  },

  updateBenefit(benefit: LevelBenefitDTO): Promise<AxiosResponse<LevelBenefitDTO>> {
    return apiClient.put<LevelBenefitDTO>('/admin/benefits/' + benefit.id, benefit)
  },

  deleteBenefit(id: number): Promise<AxiosResponse<string>> {
    return apiClient.delete<string>('/admin/benefits/' + id)
  },
  addServiceItem(levelId: number, name: string, description: string): Promise<AxiosResponse<LevelServiceItemDTO>> {
    return apiClient.post<LevelServiceItemDTO>('/admin/levels/' + levelId + '/services' , {name, description})
  },

  updateServiceItem(serviceItem: LevelServiceItemDTO): Promise<AxiosResponse<LevelServiceItemDTO>> {
    return apiClient.put<LevelServiceItemDTO>('/admin/services/' + serviceItem.id, serviceItem)
  },

  deleteServiceItem(id: number): Promise<AxiosResponse<string>> {
    return apiClient.delete<string>('/admin/services/' + id)
  }

}