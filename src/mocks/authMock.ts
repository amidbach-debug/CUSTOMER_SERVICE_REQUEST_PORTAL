import type { AuthSession, AuthUser } from '../types/auth'

type MockUser = AuthUser & {
  password: string
}

const USERS_KEY = 'csr-auth-users'
const SESSION_KEY = 'csr-auth-session'

const demoUsers: MockUser[] = [
  {
    id: 'user-demo-1',
    fullName: 'Demo Agent',
    email: 'demo@portal.local',
    password: 'Password123',
  },
]

const isBrowser = typeof window !== 'undefined'

function cloneUser(user: MockUser): MockUser {
  return { ...user }
}

function readUsers(): MockUser[] {
  if (!isBrowser) {
    return demoUsers.map(cloneUser)
  }

  const stored = window.localStorage.getItem(USERS_KEY)

  if (!stored) {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(demoUsers))
    return demoUsers.map(cloneUser)
  }

  try {
    const parsed = JSON.parse(stored) as MockUser[]
    if (!Array.isArray(parsed) || parsed.length === 0) {
      window.localStorage.setItem(USERS_KEY, JSON.stringify(demoUsers))
      return demoUsers.map(cloneUser)
    }

    return parsed.map(cloneUser)
  } catch {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(demoUsers))
    return demoUsers.map(cloneUser)
  }
}

function writeUsers(users: MockUser[]) {
  if (!isBrowser) {
    return
  }

  window.localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function getMockUsers() {
  return readUsers()
}

export function findMockUserByEmail(email: string) {
  return readUsers().find((user) => user.email.toLowerCase() === email.toLowerCase())
}

export function createMockUser(fullName: string, email: string, password: string) {
  const users = readUsers()
  const user: MockUser = {
    id: `user-${crypto.randomUUID()}`,
    fullName,
    email,
    password,
  }

  writeUsers([user, ...users])
  return user
}

export function getMockSession() {
  if (!isBrowser) {
    return null
  }

  const stored = window.localStorage.getItem(SESSION_KEY)

  if (!stored) {
    return null
  }

  try {
    return JSON.parse(stored) as AuthSession
  } catch {
    window.localStorage.removeItem(SESSION_KEY)
    return null
  }
}

export function setMockSession(session: AuthSession) {
  if (!isBrowser) {
    return
  }

  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearMockSession() {
  if (!isBrowser) {
    return
  }

  window.localStorage.removeItem(SESSION_KEY)
}

export function toPublicUser(user: MockUser) {
  const { password: _password, ...publicUser } = user
  return publicUser
}