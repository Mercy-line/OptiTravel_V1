'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/animations/scroll-reveal'

const team = [
  {
    name: 'Sarah Mitchell',
    role: 'Chief Strategy Officer',
    expertise: 'Destination Strategy & Market Analysis',
  },
  {
    name: 'James Chen',
    role: 'VP of Analytics',
    expertise: 'Data Science & Economic Impact',
  },
  {
    name: 'Elena Rodriguez',
    role: 'VP of Implementation',
    expertise: 'Project Execution & Stakeholder Management',
  },
  {
    name: 'David Patel',
    role: 'VP of Innovation',
    expertise: 'Technology & Sustainability Solutions',
  },
]

export function LeadershipSection() {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <h2 className="font-jakarta text-4xl font-bold text-foreground mb-4">Leadership Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experts with decades of combined experience transforming global tourism destinations
            </p>
          </div>
        </ScrollReveal>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <ScrollReveal key={index} direction="up">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center p-6 rounded-xl bg-card hover:shadow-md transition-shadow"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent to-accent/50 mx-auto mb-4" />
                <h3 className="font-jakarta font-bold text-lg text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-accent font-semibold mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.expertise}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
