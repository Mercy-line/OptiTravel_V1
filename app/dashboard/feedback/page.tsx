'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

interface FeedbackSubmission {
  id: string
  type: 'feedback' | 'bug' | 'feature' | 'other'
  subject: string
  message: string
  date: string
  status: 'submitted' | 'reviewed' | 'resolved'
}

export default function FeedbackPage() {
  const [formData, setFormData] = useState({
    type: 'feedback' as const,
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submissions, setSubmissions] = useState<FeedbackSubmission[]>([])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.subject && formData.message) {
      const newSubmission: FeedbackSubmission = {
        id: `feedback-${Date.now()}`,
        type: formData.type,
        subject: formData.subject,
        message: formData.message,
        date: new Date().toLocaleDateString(),
        status: 'submitted',
      }
      setSubmissions([newSubmission, ...submissions])
      setFormData({ type: 'feedback', subject: '', message: '' })
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 5000)
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'feedback':
        return 'bg-blue-500/10 text-blue-600'
      case 'bug':
        return 'bg-red-500/10 text-red-600'
      case 'feature':
        return 'bg-green-500/10 text-green-600'
      default:
        return 'bg-gray-500/10 text-gray-600'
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
      <div>
        <h1 className="text-3xl font-jakarta font-bold text-primary">Submit Feedback</h1>
        <p className="text-muted-foreground mt-1">Share your thoughts and suggestions with us</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Feedback Form */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-xl p-8">
            {submitted && (
              <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-600">
                Thank you! Your feedback has been submitted successfully.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Feedback Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      type: e.target.value as 'feedback' | 'bug' | 'feature' | 'other',
                    })
                  }
                  className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground"
                >
                  <option value="feedback">General Feedback</option>
                  <option value="bug">Bug Report</option>
                  <option value="feature">Feature Request</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="Brief title of your feedback..."
                  className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Describe your feedback in detail..."
                  className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground h-48 resize-none"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-white font-medium py-3"
              >
                Submit Feedback
              </Button>
            </form>
          </div>

          {/* Tips */}
          <div className="mt-6 bg-accent/10 border border-accent/20 rounded-xl p-6">
            <h3 className="font-jakarta font-bold text-primary mb-3">Tips for Good Feedback</h3>
            <ul className="text-sm text-foreground space-y-2 list-disc list-inside">
              <li>Be specific and describe the context</li>
              <li>Include steps to reproduce if reporting a bug</li>
              <li>Explain the impact of your feedback</li>
              <li>Be constructive and professional</li>
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Info Card */}
          <div className="bg-gradient-to-br from-accent/10 to-secondary/10 border border-accent/20 rounded-xl p-6 mb-6">
            <h3 className="font-jakarta font-bold text-primary mb-4">About This Portal</h3>
            <p className="text-sm text-foreground mb-4">
              This portal allows you to directly submit feedback, report bugs, or request new features.
            </p>
            <p className="text-xs text-muted-foreground">
              Our team reviews all submissions and responds within 2-3 business days.
            </p>
          </div>

          {/* Response Time */}
          <div className="bg-card border border-border rounded-xl p-6 mb-6">
            <h3 className="font-jakarta font-bold text-primary mb-4">Response Timeline</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="text-2xl">1️⃣</div>
                <div>
                  <p className="text-sm font-medium text-foreground">Submission</p>
                  <p className="text-xs text-muted-foreground">Immediate</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="text-2xl">2️⃣</div>
                <div>
                  <p className="text-sm font-medium text-foreground">Review</p>
                  <p className="text-xs text-muted-foreground">2-3 business days</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="text-2xl">3️⃣</div>
                <div>
                  <p className="text-sm font-medium text-foreground">Resolution</p>
                  <p className="text-xs text-muted-foreground">Variable based on type</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Submissions History */}
      {submissions.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-jakarta font-bold text-primary">Your Submissions</h2>
          <div className="space-y-3">
            {submissions.map((submission) => (
              <div
                key={submission.id}
                className="bg-card border border-border rounded-xl p-6 hover:border-accent/50 transition"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex gap-3">
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${getTypeColor(submission.type)}`}>
                      {submission.type.charAt(0).toUpperCase() + submission.type.slice(1)}
                    </span>
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${getStatusColor(submission.status)}`}>
                      {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{submission.date}</p>
                </div>
                <h3 className="font-medium text-foreground mb-2">{submission.subject}</h3>
                <p className="text-sm text-muted-foreground">{submission.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
