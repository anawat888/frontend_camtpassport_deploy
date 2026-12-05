export type UserStatus = 'Active' | 'Inactive'

export interface User {
  id: number
  username: string
  name: string
  surname: string
  email: string
  province: string
  level: number
  status: UserStatus
  image: string
  badges: number[]
}

export interface RegisterForm {
  username: string
  password: string
  name: string
  surname: string
  email: string
  province: string
  image: string
}

export interface UserDTO{
  id: number
  level: number
  username: string
  name: string
  surname: string
  email: string
  province: string
  status: UserStatus
  image: string
  levelName: string
  roles: string[]
}

export interface LoginForm {
  username: string
  password: string
}

export interface AuthResponse {
  token: string
  user: UserDTO
}

export interface UserUpdateForm {
  name: string
  surname: string
  email: string
  province: string
  image: string
}
