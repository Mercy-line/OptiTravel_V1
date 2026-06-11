'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/animations/scroll-reveal'
import { CheckCircle2 } from 'lucide-react'

const reasons = [
  'Data-driven strategy and proven methodologies',
  'Deep expertise across 50+ global destinations',
  'Award-winning team of 200+ consultants',
  'Sustainable growth that benefits communities',
  'Real-time monitoring and optimization',
  'Measurable results with transparent reporting',
]

export function WhyOptiTravelSection() {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <ScrollReveal direction="left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-jakarta text-4xl font-bold text-foreground mb-6">
                Why Choose OptiTravel
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We combine strategic expertise, industry knowledge, and proven execution to deliver transformative results for tourism destinations worldwide.
              </p>

              <div className="space-y-4">
                {reasons.map((reason, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.5 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <p className="text-foreground font-medium">{reason}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </ScrollReveal>

          {/* Right visual */}
          <ScrollReveal direction="right">
            <motion.div
              className="relative h-96 rounded-2xl overflow-hidden shadow-lg"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src="/images/wellness-resort.png"
                alt="Why OptiTravel - Partnership"
                fill
                className="object-cover"
              />
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent"
              />
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
