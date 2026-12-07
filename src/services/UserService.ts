import apiClient from '@/services/AxiosClient'
import type { UserDTO, UserUpdateForm } from '@/types/user'

export default {
  getProfile() {
    return apiClient.get<UserDTO>('/api/v1/user/profile')
  },
  updateProfile(form: UserUpdateForm) {
    return apiClient.put<UserDTO>('/api/v1/user/profile', form)
  },
}
