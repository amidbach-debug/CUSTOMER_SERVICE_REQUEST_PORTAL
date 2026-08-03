export type AuthUser = {
  id: string
  fullName: string
  email: string
}

export type AuthSession = {
  user: AuthUser
  rememberMe: boolean
}

export type LoginValues = {
  email: string
  password: string
  rememberMe: boolean
}

export type RegisterValues = {
  fullName: string
  email: string
  password: string
  confirmPassword: string
}

export type AuthErrorCode = 'INVALID_CREDENTIALS' | 'EMAIL_ALREADY_USED' | 'UNKNOWN'

export class AuthServiceError extends Error {
  code: AuthErrorCode

  constructor(code: AuthErrorCode, message: string) {
    super(message)
    this.name = 'AuthServiceError'
    this.code = code
  }
}