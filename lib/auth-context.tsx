'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export type UserRole = 'admin' | 'client'

export interface User {
  id: string
  email: string
  role: UserRole
  name: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const MOCK_USERS = {
  'admin@optitravel.com': {
    id: 'admin-001',
    email: 'admin@optitravel.com',
    password: 'admin123',
    role: 'admin' as UserRole,
    name: 'Admin User',
  },
  'client@optitravel.com': {
    id: 'client-001',
    email: 'client@optitravel.com',
    password: 'client123',
    role: 'client' as UserRole,
    name: 'Client User',
  },
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('optitravel_user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem('optitravel_user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    const mockUser = MOCK_USERS[email as keyof typeof MOCK_USERS]
    
    if (!mockUser || mockUser.password !== password) {
      throw new Error('Invalid email or password')
    }

    const userData: User = {
      id: mockUser.id,
      email: mockUser.email,
      role: mockUser.role,
      name: mockUser.name,
    }

    setUser(userData)
    localStorage.setItem('optitravel_user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('optitravel_user')
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
