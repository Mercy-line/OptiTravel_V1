'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'

interface DashboardUser {
  id: string
  name: string
  email: string
  role: 'admin' | 'client'
  status: 'active' | 'inactive'
  joinDate: string
}

export default function UsersPage() {
  const [users, setUsers] = useState<DashboardUser[]>([])
  const [isAddingUser, setIsAddingUser] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'client' as const,
  })
  const [editingId, setEditingId] = useState<string | null>(null)

  useEffect(() => {
    const defaultUsers: DashboardUser[] = [
      {
        id: 'admin-001',
        name: 'Admin User',
        email: 'admin@optitravel.com',
        role: 'admin',
        status: 'active',
        joinDate: '2024-01-15',
      },
      {
        id: 'client-001',
        name: 'Client User',
        email: 'client@optitravel.com',
        role: 'client',
        status: 'active',
        joinDate: '2024-02-20',
      },
    ]
    const stored = localStorage.getItem('optitravel_users')
    setUsers(stored ? JSON.parse(stored) : defaultUsers)
  }, [])

  const handleAddUser = () => {
    if (formData.name && formData.email) {
      const newUser: DashboardUser = {
        id: `user-${Date.now()}`,
        name: formData.name,
        email: formData.email,
        role: formData.role,
        status: 'active',
        joinDate: new Date().toISOString().split('T')[0],
      }
      const updatedUsers = [...users, newUser]
      setUsers(updatedUsers)
      localStorage.setItem('optitravel_users', JSON.stringify(updatedUsers))
      setFormData({ name: '', email: '', role: 'client' })
      setIsAddingUser(false)
    }
  }

  const handleDeleteUser = (userId: string) => {
    const updatedUsers = users.filter((u) => u.id !== userId)
    setUsers(updatedUsers)
    localStorage.setItem('optitravel_users', JSON.stringify(updatedUsers))
  }

  const handleToggleStatus = (userId: string, newStatus: 'active' | 'inactive') => {
    const updatedUsers = users.map((u) =>
      u.id === userId ? { ...u, status: newStatus } : u
    )
    setUsers(updatedUsers)
    localStorage.setItem('optitravel_users', JSON.stringify(updatedUsers))
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-jakarta font-bold text-primary">User Management</h1>
          <p className="text-muted-foreground mt-1">Manage admin and client accounts</p>
        </div>
        <Button
          onClick={() => setIsAddingUser(!isAddingUser)}
          className="bg-accent hover:bg-accent/90 text-white"
        >
          {isAddingUser ? 'Cancel' : '+ Add User'}
        </Button>
      </div>

      {/* Add User Form */}
      {isAddingUser && (
        <div className="bg-card border border-accent/20 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-jakarta font-bold text-primary">Create New User</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-primary mb-2">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground"
                placeholder="Full Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground"
                placeholder="user@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-2">Role</label>
              <select
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value as 'admin' | 'client' })
                }
                className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground"
              >
                <option value="client">Client</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>
          <Button
            onClick={handleAddUser}
            className="bg-accent hover:bg-accent/90 text-white"
          >
            Create User
          </Button>
        </div>
      )}

      {/* Users Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-6 py-4 text-sm font-medium text-primary">Name</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-primary">Email</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-primary">Role</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-primary">Join Date</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-primary">Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-primary">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-muted/30 transition">
                  <td className="px-6 py-4">
                    <p className="font-medium text-foreground">{user.name}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-xs font-medium px-3 py-1 rounded-full ${
                        user.role === 'admin'
                          ? 'bg-purple-500/10 text-purple-600'
                          : 'bg-blue-500/10 text-blue-600'
                      }`}
                    >
                      {user.role === 'admin' ? 'Admin' : 'Client'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-muted-foreground">{user.joinDate}</p>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() =>
                        handleToggleStatus(
                          user.id,
                          user.status === 'active' ? 'inactive' : 'active'
                        )
                      }
                      className={`text-xs font-medium px-3 py-1 rounded-full cursor-pointer ${
                        user.status === 'active'
                          ? 'bg-green-500/10 text-green-600 hover:bg-orange-500/10 hover:text-orange-600'
                          : 'bg-gray-500/10 text-gray-600 hover:bg-green-500/10 hover:text-green-600'
                      }`}
                    >
                      {user.status === 'active' ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleDeleteUser(user.id)}
                      className="text-sm text-destructive hover:text-destructive/80 font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-muted-foreground text-sm font-medium mb-2">Total Users</p>
          <p className="text-4xl font-jakarta font-bold text-primary">{users.length}</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-muted-foreground text-sm font-medium mb-2">Admins</p>
          <p className="text-4xl font-jakarta font-bold text-primary">
            {users.filter((u) => u.role === 'admin').length}
          </p>
        </div>
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-muted-foreground text-sm font-medium mb-2">Active Users</p>
          <p className="text-4xl font-jakarta font-bold text-primary">
            {users.filter((u) => u.status === 'active').length}
          </p>
        </div>
      </div>
    </div>
  )
}
