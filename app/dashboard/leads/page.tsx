'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'

interface Lead {
  id: string
  name: string
  email: string
  subject: string
  message: string
  date: string
  read: boolean
  status: 'new' | 'in-progress' | 'resolved'
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [reply, setReply] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const stored = localStorage.getItem('optitravel_leads')
    const defaultLeads: Lead[] = [
      {
        id: '1',
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        subject: 'Strategic Partnership Inquiry',
        message: 'I am interested in discussing a strategic partnership for our tourism destination. We would like to explore opportunities for growth and market expansion.',
        date: new Date().toLocaleDateString(),
        read: true,
        status: 'resolved',
      },
      {
        id: '2',
        name: 'David Chen',
        email: 'david.chen@example.com',
        subject: 'Analytics Dashboard Demo',
        message: 'Could we schedule a demo of your analytics dashboard? We are particularly interested in the real-time metrics and reporting capabilities.',
        date: new Date(Date.now() - 86400000).toLocaleDateString(),
        read: false,
        status: 'new',
      },
    ]
    setLeads(stored ? JSON.parse(stored) : defaultLeads)
  }, [])

  const filteredLeads = leads.filter((lead) => {
    if (filter === 'unread') return !lead.read
    if (filter === 'new') return lead.status === 'new'
    return true
  })

  const handleMarkAsRead = (leadId: string) => {
    setLeads(
      leads.map((lead) =>
        lead.id === leadId ? { ...lead, read: true } : lead
      )
    )
    localStorage.setItem('optitravel_leads', JSON.stringify(leads))
  }

  const handleStatusChange = (leadId: string, status: 'new' | 'in-progress' | 'resolved') => {
    const updatedLeads = leads.map((lead) =>
      lead.id === leadId ? { ...lead, status } : lead
    )
    setLeads(updatedLeads)
    localStorage.setItem('optitravel_leads', JSON.stringify(updatedLeads))
    
    if (selectedLead?.id === leadId) {
      setSelectedLead({ ...selectedLead, status })
    }
  }

  const handleSendReply = () => {
    if (selectedLead && reply.trim()) {
      const updatedLeads = leads.map((lead) =>
        lead.id === selectedLead.id
          ? { ...lead, read: true, status: 'in-progress' as const }
          : lead
      )
      setLeads(updatedLeads)
      localStorage.setItem('optitravel_leads', JSON.stringify(updatedLeads))
      setReply('')
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-jakarta font-bold text-primary">Inquiries & Leads</h1>
        <p className="text-muted-foreground mt-1">Manage and respond to client inquiries</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leads List */}
        <div className="lg:col-span-1">
          <div className="mb-4">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full px-4 py-2 border border-input rounded-lg bg-card text-foreground"
            >
              <option value="all">All Leads ({leads.length})</option>
              <option value="unread">Unread ({leads.filter((l) => !l.read).length})</option>
              <option value="new">New ({leads.filter((l) => l.status === 'new').length})</option>
            </select>
          </div>

          <div className="space-y-3">
            {filteredLeads.map((lead) => (
              <button
                key={lead.id}
                onClick={() => {
                  setSelectedLead(lead)
                  handleMarkAsRead(lead.id)
                }}
                className={`w-full text-left p-4 rounded-lg border transition ${
                  selectedLead?.id === lead.id
                    ? 'bg-accent/10 border-accent'
                    : 'bg-card border-border hover:border-accent/50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <p className="font-medium text-foreground">{lead.name}</p>
                  {!lead.read && (
                    <div className="w-3 h-3 rounded-full bg-accent flex-shrink-0"></div>
                  )}
                </div>
                <p className="text-sm text-muted-foreground truncate">{lead.subject}</p>
                <p className="text-xs text-muted-foreground mt-1">{lead.date}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Lead Detail */}
        <div className="lg:col-span-2">
          {selectedLead ? (
            <div className="bg-card border border-border rounded-xl p-6 space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-jakarta font-bold text-primary">
                      {selectedLead.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">{selectedLead.email}</p>
                  </div>
                  <select
                    value={selectedLead.status}
                    onChange={(e) =>
                      handleStatusChange(selectedLead.id, e.target.value as any)
                    }
                    className="px-4 py-2 border border-input rounded-lg bg-background text-foreground text-sm"
                  >
                    <option value="new">New</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full ${
                      selectedLead.status === 'new'
                        ? 'bg-blue-500/10 text-blue-600'
                        : selectedLead.status === 'in-progress'
                        ? 'bg-orange-500/10 text-orange-600'
                        : 'bg-green-500/10 text-green-600'
                    }`}
                  >
                    {selectedLead.status === 'new'
                      ? 'New Inquiry'
                      : selectedLead.status === 'in-progress'
                      ? 'In Progress'
                      : 'Resolved'}
                  </span>
                  <p className="text-xs text-muted-foreground">{selectedLead.date}</p>
                </div>
              </div>

              {/* Message */}
              <div className="border-t border-border pt-6">
                <p className="text-sm font-medium text-primary mb-3">Subject</p>
                <h3 className="text-lg font-medium text-foreground mb-6">
                  {selectedLead.subject}
                </h3>

                <p className="text-sm font-medium text-primary mb-3">Message</p>
                <p className="text-foreground whitespace-pre-wrap bg-muted/30 p-4 rounded-lg">
                  {selectedLead.message}
                </p>
              </div>

              {/* Reply */}
              <div className="border-t border-border pt-6">
                <p className="text-sm font-medium text-primary mb-3">Send Reply</p>
                <textarea
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Type your response here..."
                  className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground h-32 resize-none mb-3"
                />
                <Button
                  onClick={handleSendReply}
                  disabled={!reply.trim()}
                  className="bg-accent hover:bg-accent/90 text-white disabled:opacity-50"
                >
                  Send Reply
                </Button>
              </div>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-xl p-8 flex items-center justify-center h-96">
              <div className="text-center">
                <p className="text-muted-foreground">Select a lead to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
