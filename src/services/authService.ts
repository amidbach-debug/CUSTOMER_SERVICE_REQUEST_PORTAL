import {
  clearMockSession,
  createMockUser,
  findMockUserByEmail,
  getMockSession,
  toPublicUser,
  setMockSession,
} from '../mocks/authMock'
import type {
  AuthSession,
  AuthUser,
  LoginValues,
  RegisterValues,
} from '../types/auth'
import { AuthServiceError } from '../types/auth'

function simulateLatency() {
  return new Promise((resolve) => {
    window.setTimeout(resolve, 350)
  })
}

export async function getStoredSession(): Promise<AuthSession | null> {
  return getMockSession()
}

export async function login(values: LoginValues): Promise<AuthSession> {
  await simulateLatency()

  const existingUser = findMockUserByEmail(values.email)

  if (!existingUser || existingUser.password !== values.password) {
    throw new AuthServiceError('INVALID_CREDENTIALS', 'Invalid email or password.')
  }

  const session: AuthSession = {
    user: toPublicUser(existingUser),
    rememberMe: values.rememberMe,
  }

  setMockSession(session)
  return session
}

export async function register(values: RegisterValues): Promise<AuthSession> {
  await simulateLatency()

  const existingUser = findMockUserByEmail(values.email)

  if (existingUser) {
    throw new AuthServiceError('EMAIL_ALREADY_USED', 'That email is already registered.')
  }

  const createdUser = createMockUser(values.fullName.trim(), values.email, values.password)

  const session: AuthSession = {
    user: toPublicUser(createdUser),
    rememberMe: true,
  }

  setMockSession(session)
  return session
}

export async function logout(): Promise<void> {
  await simulateLatency()
  clearMockSession()
}

export function mapSessionUser(session: AuthSession | null): AuthUser | null {
  return session?.user ?? null
}