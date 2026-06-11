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
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/20 to-background">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block rounded-full bg-secondary/10 px-4 py-2 text-sm font-medium text-secondary border border-secondary/20 mb-4"
            >
              Market Intelligence
            </motion.div>
            <h2 className="font-jakarta text-4xl font-bold text-foreground text-balance mb-6">
              Tourism Market at a Glance
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Insights from our comprehensive analysis of global tourism trends and destinations.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {insights.map((insight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.1,
                duration: 0.6,
              }}
              viewport={{ once: true }}
              className="group relative rounded-xl border border-border bg-card p-6 hover:border-accent/50 transition-colors"
            >
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10">
                <div className="flex items-end gap-2 mb-4">
                  <div className="text-4xl font-jakarta font-bold text-accent">
                    <CountUp end={insight.value} duration={2} />
                  </div>
                  <span className="text-lg text-muted-foreground font-semibold mb-1">
                    {insight.suffix}
                  </span>
                </div>

                <h3 className="font-jakarta font-bold text-foreground mb-2">{insight.label}</h3>
                <p className="text-sm text-muted-foreground">{insight.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Supporting statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 rounded-xl border border-border bg-card p-8 text-center"
        >
          <p className="text-lg text-foreground max-w-3xl mx-auto font-semibold text-balance">
            The global tourism industry faces a critical transition: adapt to changing traveler behaviors,
            sustainability demands, and technological disruption, or risk irrelevance.
            <span className="block text-accent mt-2">
              We help destinations lead this transformation.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
