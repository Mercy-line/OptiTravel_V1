'use client'

import { useState, useEffect } from 'react'

interface ClientRequest {
  id: string
  subject: string
  message: string
  type: string
  date: string
  status: 'submitted' | 'reviewed' | 'resolved'
  lastUpdate: string
}

export default function RequestsPage() {
  const [requests, setRequests] = useState<ClientRequest[]>([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const defaultRequests: ClientRequest[] = [
      {
        id: '1',
        subject: 'Dashboard Access Request',
        message: 'Requesting access to the analytics dashboard for our team',
        type: 'feature',
        date: '2024-01-15',
        status: 'resolved',
        lastUpdate: '2024-01-18',
      },
      {
        id: '2',
        subject: 'Report Export Issue',
        message: 'Unable to export reports in PDF format from the portal',
        type: 'bug',
        date: '2024-01-20',
        status: 'reviewed',
        lastUpdate: '2024-01-22',
      },
    ]
    setRequests(defaultRequests)
  }, [])

  const filteredRequests = requests.filter((req) => {
    if (filter === 'submitted') return req.status === 'submitted'
    if (filter === 'reviewed') return req.status === 'reviewed'
    if (filter === 'resolved') return req.status === 'resolved'
    return true
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'feedback':
        return '💬'
      case 'bug':
        return '🐛'
      case 'feature':
        return '⭐'
      default:
        return '📋'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted':
        return 'bg-orange-500/10 text-orange-600'
      case 'reviewed':
        return 'bg-blue-500/10 text-blue-600'
      case 'resolved':
        return 'bg-green-500/10 text-green-600'
      default:
        return 'bg-gray-500/10 text-gray-600'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-jakarta font-bold text-primary">My Requests</h1>
          <p className="text-muted-foreground mt-1">Track the status of your submissions</p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 border border-input rounded-lg bg-card text-foreground"
        >
          <option value="all">All Requests ({requests.length})</option>
          <option value="submitted">Submitted ({requests.filter((r) => r.status === 'submitted').length})</option>
          <option value="reviewed">Reviewed ({requests.filter((r) => r.status === 'reviewed').length})</option>
          <option value="resolved">Resolved ({requests.filter((r) => r.status === 'resolved').length})</option>
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-muted-foreground text-sm font-medium mb-2">Total Requests</p>
          <p className="text-4xl font-jakarta font-bold text-primary">{requests.length}</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-muted-foreground text-sm font-medium mb-2">Pending Review</p>
          <p className="text-4xl font-jakarta font-bold text-primary">
            {requests.filter((r) => r.status !== 'resolved').length}
          </p>
        </div>
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-muted-foreground text-sm font-medium mb-2">Resolved</p>
          <p className="text-4xl font-jakarta font-bold text-primary">
            {requests.filter((r) => r.status === 'resolved').length}
          </p>
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {filteredRequests.length > 0 ? (
          filteredRequests.map((request) => (
            <div
              key={request.id}
              className="bg-card border border-border rounded-xl p-6 hover:border-accent/50 transition"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4 flex-1">
                  <div className="text-3xl">{getTypeIcon(request.type)}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-jakarta font-bold text-primary mb-1">
                      {request.subject}
                    </h3>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className={`text-xs font-medium px-3 py-1 rounded-full capitalize ${getStatusColor(request.status)}`}>
                        {request.status}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Submitted: {request.date}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Last Update: {request.lastUpdate}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-foreground text-sm bg-muted/30 p-4 rounded-lg">
                {request.message}
              </p>

              {request.status !== 'submitted' && (
                <div className="mt-4 p-4 bg-accent/10 border border-accent/20 rounded-lg">
                  <p className="text-sm text-accent font-medium mb-2">Update</p>
                  <p className="text-sm text-foreground">
                    {request.status === 'reviewed'
                      ? 'Your request has been reviewed. We are working on a solution and will update you shortly.'
                      : 'Your request has been resolved. Thank you for your feedback!'}
                  </p>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="bg-card border border-border rounded-xl p-12 text-center">
            <p className="text-muted-foreground">No requests found</p>
          </div>
        )}
      </div>

      {/* Help Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-accent/10 to-secondary/10 border border-accent/20 rounded-xl p-6">
          <h3 className="font-jakarta font-bold text-primary mb-4">Need Help?</h3>
          <p className="text-sm text-foreground mb-4">
            Check the status of your requests here. Our team is actively working on feedback and feature requests.
          </p>
          <p className="text-xs text-muted-foreground">
            Average response time: 2-3 business days
          </p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="font-jakarta font-bold text-primary mb-4">Request Types</h3>
          <div className="space-y-2 text-sm">
            <p className="text-foreground"><span className="mr-2">💬</span> Feedback - Suggestions</p>
            <p className="text-foreground"><span className="mr-2">🐛</span> Bug - Technical issues</p>
            <p className="text-foreground"><span className="mr-2">⭐</span> Feature - New capabilities</p>
          </div>
        </div>
      </div>
    </div>
  )
}
