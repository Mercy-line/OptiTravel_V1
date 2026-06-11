'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface DashboardStats {
  totalLeads: number
  unreadLeads: number
  totalUsers: number
  pageViews: number
}

export default function AdminOverview() {
  const [stats, setStats] = useState<DashboardStats>({
    totalLeads: 0,
    unreadLeads: 0,
    totalUsers: 0,
    pageViews: 0,
  })

  useEffect(() => {
    const leads = JSON.parse(localStorage.getItem('optitravel_leads') || '[]')
    const users = JSON.parse(localStorage.getItem('optitravel_users') || '[]')
    const analytics = JSON.parse(localStorage.getItem('optitravel_analytics') || '{"pageViews": 1250}')

    setStats({
      totalLeads: leads.length,
      unreadLeads: leads.filter((l: any) => !l.read).length,
      totalUsers: users.length + 2,
      pageViews: analytics.pageViews,
    })
  }, [])

  const statCards = [
    {
      label: 'Total Inquiries',
      value: stats.totalLeads,
      change: '+12%',
      href: '/dashboard/leads',
      icon: '📥',
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: 'Unread Messages',
      value: stats.unreadLeads,
      change: 'Pending',
      href: '/dashboard/leads',
      icon: '💬',
      color: 'from-orange-500 to-orange-600',
    },
    {
      label: 'Total Users',
      value: stats.totalUsers,
      change: '+5%',
      href: '/dashboard/users',
      icon: '👥',
      color: 'from-green-500 to-green-600',
    },
    {
      label: 'Page Views',
      value: stats.pageViews.toLocaleString(),
      change: '+8.2%',
      href: '/dashboard/analytics',
      icon: '📊',
      color: 'from-purple-500 to-purple-600',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-jakarta font-bold text-primary">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your OptiTravel operations</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:border-accent/50 transition"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-xl`}>
                {stat.icon}
              </div>
              <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded">
                {stat.change}
              </span>
            </div>
            <p className="text-muted-foreground text-sm font-medium mb-1">{stat.label}</p>
            <p className="text-3xl font-jakarta font-bold text-primary">{stat.value}</p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-8">
          <h2 className="text-lg font-jakarta font-bold text-primary mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              href="/dashboard/content"
              className="block p-4 rounded-lg border border-border hover:border-accent hover:bg-accent/5 transition"
            >
              <p className="font-medium text-primary">📝 Edit Website Content</p>
              <p className="text-sm text-muted-foreground">Update hero, case studies, team info</p>
            </Link>
            <Link
              href="/dashboard/leads"
              className="block p-4 rounded-lg border border-border hover:border-accent hover:bg-accent/5 transition"
            >
              <p className="font-medium text-primary">📥 View New Inquiries</p>
              <p className="text-sm text-muted-foreground">Respond to client inquiries</p>
            </Link>
            <Link
              href="/dashboard/users"
              className="block p-4 rounded-lg border border-border hover:border-accent hover:bg-accent/5 transition"
            >
              <p className="font-medium text-primary">👤 Manage Users</p>
              <p className="text-sm text-muted-foreground">Create, edit, or delete user accounts</p>
            </Link>
          </div>
        </div>

        <div className="bg-gradient-to-br from-accent/10 to-secondary/10 border border-accent/20 rounded-xl p-8">
          <h2 className="text-lg font-jakarta font-bold text-primary mb-4">System Status</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-card/50">
              <p className="text-sm text-foreground">Website</p>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-xs font-medium text-green-600">Operational</span>
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-card/50">
              <p className="text-sm text-foreground">Dashboard</p>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-xs font-medium text-green-600">Operational</span>
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-card/50">
              <p className="text-sm text-foreground">Email Notifications</p>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-xs font-medium text-green-600">Operational</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
