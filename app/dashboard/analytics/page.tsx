'use client'

import { useState, useEffect } from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface AnalyticsData {
  date: string
  visits: number
  leads: number
  conversion: number
}

interface TrafficData {
  source: string
  users: number
  percentage: number
}

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData[]>([])
  const [trafficData, setTrafficData] = useState<TrafficData[]>([])
  const [dateRange, setDateRange] = useState('7d')

  useEffect(() => {
    generateAnalyticsData()
  }, [dateRange])

  const generateAnalyticsData = () => {
    const days = dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : 90
    const data = Array.from({ length: days }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (days - i))
      return {
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        visits: Math.floor(Math.random() * 500) + 800,
        leads: Math.floor(Math.random() * 20) + 10,
        conversion: Math.floor(Math.random() * 5) + 2,
      }
    })
    setAnalyticsData(data)

    setTrafficData([
      { source: 'Organic Search', users: 3250, percentage: 45 },
      { source: 'Direct', users: 2100, percentage: 29 },
      { source: 'Referral', users: 1200, percentage: 16 },
      { source: 'Social Media', users: 450, percentage: 6 },
      { source: 'Other', users: 200, percentage: 4 },
    ])
  }

  const totalVisits = analyticsData.reduce((sum, d) => sum + d.visits, 0)
  const totalLeads = analyticsData.reduce((sum, d) => sum + d.leads, 0)
  const avgConversion = (analyticsData.reduce((sum, d) => sum + d.conversion, 0) / analyticsData.length).toFixed(1)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-jakarta font-bold text-primary">Analytics</h1>
          <p className="text-muted-foreground mt-1">Track your website performance</p>
        </div>
        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="px-4 py-2 border border-input rounded-lg bg-card text-foreground"
        >
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
          <option value="90d">Last 90 Days</option>
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-muted-foreground text-sm font-medium mb-2">Total Visits</p>
          <p className="text-4xl font-jakarta font-bold text-primary mb-2">
            {totalVisits.toLocaleString()}
          </p>
          <p className="text-xs text-green-600 font-medium">↑ 12.5% vs previous period</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-muted-foreground text-sm font-medium mb-2">Total Leads Generated</p>
          <p className="text-4xl font-jakarta font-bold text-primary mb-2">
            {totalLeads}
          </p>
          <p className="text-xs text-green-600 font-medium">↑ 8.2% vs previous period</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-muted-foreground text-sm font-medium mb-2">Avg Conversion Rate</p>
          <p className="text-4xl font-jakarta font-bold text-primary mb-2">
            {avgConversion}%
          </p>
          <p className="text-xs text-green-600 font-medium">↑ 2.1% vs previous period</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visits and Leads Chart */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6">
          <h2 className="text-lg font-jakarta font-bold text-primary mb-6">Traffic & Leads Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'var(--foreground)' }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="visits"
                stroke="#00b3a6"
                dot={false}
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="leads"
                stroke="#4fc3f7"
                dot={false}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Traffic Sources */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-lg font-jakarta font-bold text-primary mb-6">Traffic Sources</h2>
          <div className="space-y-4">
            {trafficData.map((item) => (
              <div key={item.source}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-foreground">{item.source}</p>
                  <p className="text-sm font-bold text-primary">{item.percentage}%</p>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-accent to-secondary"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{item.users.toLocaleString()} users</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Conversion Rate Chart */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="text-lg font-jakarta font-bold text-primary mb-6">Conversion Rate Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={analyticsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="date" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
              }}
              labelStyle={{ color: 'var(--foreground)' }}
            />
            <Bar dataKey="conversion" fill="#f5b942" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
