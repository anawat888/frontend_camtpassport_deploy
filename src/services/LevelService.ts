import apiClient from './AxiosClient'
import type {LevelDTO} from '@/types/level'
import type { AxiosResponse } from 'axios'

export default {
  getLevels(): Promise<AxiosResponse<LevelDTO[]>> {
    return apiClient.get<LevelDTO[]>('/admin/levels')
  },
  getLevel(id: number): Promise<AxiosResponse<LevelDTO>> {
    return apiClient.get<LevelDTO>('/admin/levels/' + id)
  },
  

}