'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/animations/scroll-reveal'
import { AnimatedCard } from '@/components/animations/animated-card'

const team = [
  {
    name: 'Sarah Chen',
    role: 'CEO & Founder',
    bio: 'Former McKinsey Partner with 15+ years in travel & tourism strategy.',
    expertise: ['Strategy', 'Tourism Economics', 'Growth'],
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Chief Analyst',
    bio: 'Data scientist who has analyzed tourism patterns across 100+ destinations.',
    expertise: ['Data Science', 'Market Analytics', 'Modeling'],
  },
  {
    name: 'Elena Kowalski',
    role: 'Implementation Director',
    bio: 'Led successful tourism transformations for 20+ destinations across EMEA.',
    expertise: ['Implementation', 'Change Management', 'Execution'],
  },
  {
    name: 'James Wilson',
    role: 'Digital Innovation Lead',
    bio: 'Built digital platforms that serve 50M+ travelers annually.',
    expertise: ['Technology', 'Digital Strategy', 'Innovation'],
  },
]

export function LeadershipSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/20 to-background">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent border border-accent/20 mb-4"
            >
              Our Leadership
            </motion.div>
            <h2 className="font-jakarta text-4xl font-bold text-foreground text-balance mb-6">
              Experienced Global Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our leadership combines deep tourism expertise, data science, implementation excellence, and
              digital innovation.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <AnimatedCard key={index} index={index} delay={0.1}>
              <div className="space-y-4 h-full flex flex-col">
                {/* Avatar placeholder with animation */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center text-white font-jakarta font-bold text-xl"
                >
                  {member.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </motion.div>

                <div className="flex-grow">
                  <h3 className="font-jakarta font-bold text-lg text-foreground">{member.name}</h3>
                  <p className="text-sm text-accent font-semibold mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground mb-4">{member.bio}</p>
                </div>

                {/* Expertise tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                  {member.expertise.map((skill, idx) => (
                    <motion.span
                      key={idx}
                      whileHover={{ scale: 1.05 }}
                      className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent font-semibold"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  )
}
