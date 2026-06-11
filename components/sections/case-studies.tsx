'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/animations/scroll-reveal'
import { AnimatedCard } from '@/components/animations/animated-card'
import { ArrowRight } from 'lucide-react'

const caseStudies = [
  {
    title: 'Alpine Region Recovery',
    location: 'Central Europe',
    challenge: 'Post-pandemic visitor decline of 45%',
    result: 'Achieved 78% recovery in 18 months',
    metrics: [
      { label: 'Visitor Growth', value: '+78%' },
      { label: 'Revenue Uplift', value: '+62%' },
    ],
    focus: 'Strategic Repositioning & Digital Innovation',
    image: '/images/mountain-park.png',
  },
  {
    title: 'Island Destination Transformation',
    location: 'Caribbean',
    challenge: 'Seasonal volatility affecting local economy',
    result: 'Stabilized year-round tourism with 34% growth',
    metrics: [
      { label: 'Visitor Consistency', value: '+89%' },
      { label: 'Economic Impact', value: '+$450M' },
    ],
    focus: 'Market Diversification & Product Development',
    image: '/images/beach-resort.png',
  },
  {
    title: 'Urban Tourism Revitalization',
    location: 'Southeast Asia',
    challenge: 'Overcrowding and sustainability concerns',
    result: 'Distributed visitors while improving experience',
    metrics: [
      { label: 'Satisfaction Score', value: '+23%' },
      { label: 'Sustainable Growth', value: '32%' },
    ],
    focus: 'Sustainable Tourism Planning & Management',
    image: '/images/cultural-tourism.png',
  },
]

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent border border-accent/20 mb-4"
            >
              Case Studies
            </motion.div>
            <h2 className="font-jakarta text-4xl font-bold text-foreground text-balance mb-6">
              Proven Results at Scale
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real outcomes from real partnerships with destinations across the globe.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-6">
          {caseStudies.map((study, index) => (
            <AnimatedCard key={index} index={index} delay={0.2}>
              <div className="space-y-4 h-full flex flex-col">
                <div className="relative h-40 rounded-lg overflow-hidden -mx-4 -mt-4">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-jakarta font-bold text-lg text-foreground mb-1">
                    {study.title}
                  </h3>
                  <p className="text-sm text-accent font-semibold">{study.location}</p>
                </div>

                <div className="flex-grow space-y-3">
                  <div className="bg-muted/40 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-1">
                      Challenge
                    </p>
                    <p className="text-sm text-foreground">{study.challenge}</p>
                  </div>

                  <div className="bg-accent/10 rounded-lg p-3">
                    <p className="text-xs text-accent font-semibold uppercase tracking-wide mb-1">
                      Result
                    </p>
                    <p className="text-sm font-semibold text-foreground">{study.result}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border">
                  {study.metrics.map((metric, idx) => (
                    <div key={idx} className="text-center">
                      <p className="text-accent font-bold text-lg">{metric.value}</p>
                      <p className="text-xs text-muted-foreground">{metric.label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2">
                  <span className="text-accent font-semibold">{study.focus}</span>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  )
}
