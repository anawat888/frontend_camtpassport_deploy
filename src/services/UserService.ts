import apiClient from '@/services/AxiosClient'
import type { UserDTO } from '@/types/user'

export default {
  getProfile() {
    return apiClient.get<UserDTO>('/api/v1/user/profile')
  },
}
