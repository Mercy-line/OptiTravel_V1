'use client'

import { useAuth, UserRole } from '@/lib/auth-context'
import AdminOverview from '@/components/dashboard/admin-overview'
import ClientOverview from '@/components/dashboard/client-overview'

export default function DashboardPage() {
  const { user } = useAuth()

  if (!user) return null

  return (
    <>
      {user.role === 'admin' ? (
        <AdminOverview />
      ) : (
        <ClientOverview />
      )}
    </>
  )
}
