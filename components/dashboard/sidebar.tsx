'use client'

import { User } from '@/lib/auth-context'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const ADMIN_MENU = [
  { href: '/dashboard', label: 'Overview', icon: '📊' },
  { href: '/dashboard/content', label: 'Content Management', icon: '✏️' },
  { href: '/dashboard/leads', label: 'Inquiries & Leads', icon: '📥' },
  { href: '/dashboard/analytics', label: 'Analytics', icon: '📈' },
  { href: '/dashboard/users', label: 'User Management', icon: '👥' },
]

const CLIENT_MENU = [
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/dashboard/feedback', label: 'Submit Feedback', icon: '💬' },
  { href: '/dashboard/requests', label: 'My Requests', icon: '📋' },
]

export default function DashboardSidebar({ user }: { user: User }) {
  const pathname = usePathname()
  const menu = user.role === 'admin' ? ADMIN_MENU : CLIENT_MENU

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard'
    }
    return pathname.startsWith(href)
  }

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold">
            MT
          </div>
          <div>
            <h1 className="font-jakarta font-bold text-lg text-primary">OptiTravel</h1>
            <p className="text-xs text-muted-foreground">
              {user.role === 'admin' ? 'Admin Panel' : 'Client Portal'}
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive(item.href)
                ? 'bg-accent text-white'
                : 'text-foreground hover:bg-muted'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium text-sm">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* User info */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
