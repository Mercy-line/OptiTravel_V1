'use client'

import Link from 'next/link'

export default function ClientOverview() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-jakarta font-bold text-primary">Welcome to Your Dashboard</h1>
        <p className="text-muted-foreground mt-1">Manage your requests and feedback with OptiTravel</p>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/dashboard/feedback"
          className="bg-card border-2 border-accent rounded-xl p-8 hover:shadow-lg hover:border-accent/80 transition group"
        >
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-secondary/50 flex items-center justify-center text-2xl mb-4">
            💬
          </div>
          <h2 className="text-xl font-jakarta font-bold text-primary mb-2">Submit Feedback</h2>
          <p className="text-muted-foreground mb-4">
            Share your thoughts, suggestions, or report issues with our team
          </p>
          <span className="inline-flex items-center gap-2 text-accent font-medium group-hover:gap-3 transition">
            Submit Now <span>→</span>
          </span>
        </Link>

        <Link
          href="/dashboard/requests"
          className="bg-card border border-border rounded-xl p-8 hover:shadow-lg hover:border-accent/50 transition group"
        >
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-accent/50 flex items-center justify-center text-2xl mb-4">
            📋
          </div>
          <h2 className="text-xl font-jakarta font-bold text-primary mb-2">View My Requests</h2>
          <p className="text-muted-foreground mb-4">
            Track the status of all your submitted feedback and requests
          </p>
          <span className="inline-flex items-center gap-2 text-secondary font-medium group-hover:gap-3 transition">
            View Requests <span>→</span>
          </span>
        </Link>
      </div>

      {/* Info Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-accent/10 to-secondary/10 border border-accent/20 rounded-xl p-8">
          <h3 className="text-lg font-jakarta font-bold text-primary mb-4">How It Works</h3>
          <ol className="space-y-3">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center text-sm font-bold">
                1
              </span>
              <span className="text-sm text-foreground">Submit your feedback or request</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center text-sm font-bold">
                2
              </span>
              <span className="text-sm text-foreground">We review and assess your input</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center text-sm font-bold">
                3
              </span>
              <span className="text-sm text-foreground">You receive updates on progress</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center text-sm font-bold">
                4
              </span>
              <span className="text-sm text-foreground">Resolution and implementation</span>
            </li>
          </ol>
        </div>

        <div className="bg-card border border-border rounded-xl p-8">
          <h3 className="text-lg font-jakarta font-bold text-primary mb-4">Support</h3>
          <p className="text-muted-foreground mb-6">
            Need help? Our support team is ready to assist you. Contact us anytime for questions or additional assistance.
          </p>
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-primary">Email</p>
              <p className="text-sm text-accent">support@optitravel.com</p>
            </div>
            <div>
              <p className="text-sm font-medium text-primary">Response Time</p>
              <p className="text-sm text-foreground">Within 24 hours</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
