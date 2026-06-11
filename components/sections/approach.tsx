'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/animations/scroll-reveal'

const steps = [
  {
    number: '01',
    title: 'Discovery & Assessment',
    description:
      'Deep analysis of current state, market dynamics, stakeholder perspectives, and strategic opportunities.',
  },
  {
    number: '02',
    title: 'Strategy Development',
    description:
      'Co-creation of tourism strategy aligned with destination vision, competitive positioning, and growth potential.',
  },
  {
    number: '03',
    title: 'Implementation Planning',
    description:
      'Detailed roadmaps, resource allocation, and change management frameworks for effective execution.',
  },
  {
    number: '04',
    title: 'Execution & Monitoring',
    description:
      'Hands-on support, performance tracking, and optimization to ensure results exceed targets.',
  },
]

export function ApproachSection() {
  return (
    <section id="approach" className="py-24 px-4 sm:px-6 lg:px-8 bg-foreground text-white relative overflow-hidden">
      {/* Background animation */}
      <motion.div
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(79, 195, 247, 0.2) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(0, 179, 166, 0.2) 0%, transparent 50%)',
        }}
      />

      <div className="mx-auto max-w-7xl relative z-10">
        <ScrollReveal>
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block rounded-full bg-secondary/20 px-4 py-2 text-sm font-medium text-secondary border border-secondary/30 mb-4"
            >
              Our Methodology
            </motion.div>
            <h2 className="font-jakarta text-4xl font-bold text-balance mb-6">
              Proven Process for Sustainable Growth
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              We follow a structured yet flexible approach that combines data, expertise, and collaborative
              partnership to drive transformational outcomes.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.2,
                duration: 0.6,
              }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative">
                {/* Connector line for non-last items */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    transition={{ delay: index * 0.2 + 0.3, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="hidden md:block absolute left-8 top-20 w-0.5 h-32 bg-gradient-to-b from-secondary to-transparent origin-top"
                  />
                )}

                <div className="flex gap-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{
                      delay: index * 0.2,
                      duration: 0.5,
                      type: 'spring',
                    }}
                    viewport={{ once: true }}
                    className="flex-shrink-0"
                  >
                    <div className="w-16 h-16 rounded-full bg-secondary/20 border-2 border-secondary flex items-center justify-center group-hover:bg-secondary/30 transition-colors">
                      <span className="font-jakarta font-bold text-2xl text-secondary">
                        {step.number}
                      </span>
                    </div>
                  </motion.div>

                  <div className="flex-grow pt-2">
                    <h3 className="font-jakarta font-bold text-xl mb-2 group-hover:text-secondary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-white/70">{step.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
