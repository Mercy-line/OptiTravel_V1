'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/animations/scroll-reveal'
import { CheckCircle2 } from 'lucide-react'

const reasons = [
  {
    title: 'Deep Tourism Expertise',
    description:
      'Our team combines tourism professionals with data scientists, strategy consultants, and technology innovators.',
  },
  {
    title: 'Data-Driven Approach',
    description:
      'We ground all recommendations in rigorous market analysis, visitor insights, and economic impact modeling.',
  },
  {
    title: 'Global Perspective',
    description:
      'Experience across 50+ destinations and 6 continents informs our understanding of market dynamics.',
  },
  {
    title: 'Stakeholder Focus',
    description:
      'We engage communities, businesses, and governments to ensure strategies are implementable and beneficial.',
  },
  {
    title: 'Proven Track Record',
    description:
      'Our clients achieve 30-80% growth in visitor revenue within 2-3 years of strategy implementation.',
  },
  {
    title: 'Long-term Partnership',
    description:
      'We don\'t just deliver reports; we support implementation and adapt strategies to market evolution.',
  },
]

export function WhyMyTravelSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/30">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <ScrollReveal direction="left">
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-block rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent border border-accent/20 mb-4"
              >
                Why Choose MyTravel
              </motion.div>

              <h2 className="font-jakarta text-4xl font-bold text-foreground text-balance mb-6">
                The MyTravel Difference
              </h2>

              <p className="text-lg text-muted-foreground mb-8">
                We combine strategic depth, analytical rigor, and implementation excellence to deliver
                transformational results for tourism destinations.
              </p>

              <div className="space-y-4">
                {reasons.map((reason, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.1,
                      duration: 0.5,
                    }}
                    viewport={{ once: true }}
                    className="flex gap-3 group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors"
                    >
                      <CheckCircle2 className="w-5 h-5 text-accent" />
                    </motion.div>
                    <div>
                      <h4 className="font-jakarta font-bold text-foreground">{reason.title}</h4>
                      <p className="text-sm text-muted-foreground">{reason.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right visual */}
          <ScrollReveal direction="right">
            <motion.div 
              className="relative h-96 lg:h-full rounded-2xl overflow-hidden shadow-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src="/images/wellness-resort.png"
                alt="Wellness Resort - MyTravel Partnership"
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
