'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/animations/scroll-reveal'
import { CountUp } from '@/components/animations/count-up'

const insights = [
  {
    label: 'Global Tourism Revenue',
    value: 1900,
    suffix: 'B USD',
    description: 'Annual tourism market size and growth trajectory',
  },
  {
    label: 'Destinations Analyzed',
    value: 195,
    suffix: '+',
    description: 'Countries and regions in our research database',
  },
  {
    label: 'Employment Created',
    value: 330,
    suffix: 'M+',
    description: 'Direct jobs supported by tourism globally',
  },
  {
    label: 'Growth Potential',
    value: 35,
    suffix: '%',
    description: 'Average addressable opportunity for strategies',
  },
]

export function DataInsightsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <h2 className="font-jakarta text-4xl font-bold text-foreground mb-4">By The Numbers</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our impact across the global tourism industry
            </p>
          </div>
        </ScrollReveal>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {insights.map((insight, index) => (
            <ScrollReveal key={index} direction="up">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center p-6 rounded-xl bg-card hover:shadow-md transition-shadow"
              >
                <div className="mb-4">
                  <div className="font-jakarta text-4xl font-bold text-accent">
                    <CountUp end={insight.value} duration={2} />
                    <span className="ml-1">{insight.suffix}</span>
                  </div>
                </div>
                <p className="text-foreground font-semibold text-lg">{insight.label}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
