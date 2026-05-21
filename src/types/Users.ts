export type User = {
  id: number
  firstname: string
  lastname: string
  username: string
  password:string
  roleId: number
}

export type LoginPayload = {
  username: string
  password: string
  captchaToken: string
}

export type RegisterPayload = {
  firstname:string
  lastname:string
  username:string
  password:string
  password_confirmation:string
}

export type AuthResponse = {
  message: string
  token: string
  user: User
}

export type GetUserResponse = {
  data: User[]
  totalCount: number
  totalPages: number
  currentPage: number
  pageSize: number
}