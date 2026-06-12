'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/animations/scroll-reveal'

const steps = [
  {
    number: "01",
    title: "Discovery & Assessment",
    description:
      "Deep analysis of current state, market dynamics, and strategic opportunities.",
  },
  {
    number: "02",
    title: "Strategy Development",
    description:
      "Co-creation of tourism strategy aligned with your destination vision.",
  },
  {
    number: "03",
    title: "Implementation Planning",
    description:
      "Detailed roadmaps and change management frameworks for execution.",
  },
  {
    number: "04",
    title: "Execution & Monitoring",
    description: "Hands-on support and performance tracking to ensure results.",
  },
  {
    number: "05",
    title: "Scaling",
    description: "Monitor performance and adapt as your business grows.",
  },
];

export function ApproachSection() {
  return (
    <section id="approach" className="py-20 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <h2 className="font-jakarta text-4xl font-bold mb-4">Our Approach</h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              A proven methodology designed to deliver sustainable tourism growth
            </p>
          </div>
        </ScrollReveal>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <ScrollReveal key={index} direction="up">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="inline-block mb-6">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center">
                    <span className="font-jakarta text-2xl font-bold text-primary">{step.number}</span>
                  </div>
                </div>
                <h3 className="font-jakarta text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-sm text-primary-foreground/80 leading-relaxed">
                  {step.description}
                </p>
                {index < steps.length - 1 && (
                  <motion.div
                    animate={{ x: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="mt-8 text-accent text-2xl hidden lg:block"
                  >
                    →
                  </motion.div>
                )}
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
