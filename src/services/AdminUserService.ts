import apiClient from './AxiosClient'
import type { AxiosResponse } from 'axios'
import type { UserDTO } from '@/types/user'

export default {
  getUsers(perPage: number, page: number, name: string, province: string, level: string): Promise<AxiosResponse<UserDTO[]>> {
    return apiClient.get<UserDTO[]>(
      '/admin/users?_limit=' + perPage + '&_page=' + page + '&name=' + name + '&province=' + province + '&level=' + level,
    )
  },

  getUser(id: number): Promise<AxiosResponse<UserDTO>> {
    return apiClient.get<UserDTO>('/admin/users/' + id)
  },

  updateUser(
    id: number,
    name: string,
    surname: string,
    email: string,
    province: string,
    levelId: number,
  ): Promise<AxiosResponse<UserDTO>> {
    return apiClient.put<UserDTO>('/admin/users/' + id, {
      name,
      surname,
      email,
      province,
      level: { id: levelId },
    })
  },

  updateStatus(id: number, active: boolean): Promise<AxiosResponse<UserDTO>> {
    return apiClient.patch<UserDTO>('/admin/users/' + id + '/status?active=' + active)
  },
}
