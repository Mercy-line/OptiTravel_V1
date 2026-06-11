'use client'

import { User, useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function DashboardNav({ user }: { user: User }) {
  const { logout } = useAuth()
  const router = useRouter()
  const [showMenu, setShowMenu] = useState(false)

  const handleLogout = () => {
    logout()
    router.push('/auth/login')
  }

  return (
    <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-jakarta font-bold text-primary">
          {user.role === 'admin' ? 'Admin Dashboard' : 'Client Portal'}
        </h2>
        <p className="text-sm text-muted-foreground">Welcome back, {user.name}</p>
      </div>

      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted transition"
        >
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <span className="text-sm font-medium text-foreground">{user.name}</span>
          <svg
            className={`w-4 h-4 transition ${showMenu ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>

        {showMenu && (
          <div className="absolute right-0 mt-2 w-48 bg-card rounded-lg shadow-lg border border-border z-50">
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-3 text-sm text-foreground hover:bg-muted transition rounded-lg m-2 text-destructive hover:text-destructive/90"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
