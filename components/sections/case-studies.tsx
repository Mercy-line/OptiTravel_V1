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
  const featuredStudy = caseStudies[0]
  const galleryStudies = caseStudies.slice(1)

  return (
    <section id="case-studies" className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="mb-16 text-center">
            <h2 className="font-jakarta text-4xl font-bold text-foreground mb-4">Case Studies</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real outcomes from real partnerships with destinations across the globe
            </p>
          </div>
        </ScrollReveal>

        {/* Featured Case Study */}
        <ScrollReveal direction="left">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20 items-center"
          >
            {/* Featured Image */}
            <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
              <div className="relative h-72 lg:h-96 rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={featuredStudy.image}
                  alt={featuredStudy.title}
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            {/* Featured Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-jakarta text-3xl font-bold text-foreground mb-2">
                  {featuredStudy.title}
                </h3>
                <p className="text-lg text-accent font-semibold">{featuredStudy.location}</p>
              </div>

              <div className="space-y-4">
                <div className="border-l-4 border-accent pl-4">
                  <p className="text-sm text-muted-foreground uppercase tracking-wide font-semibold mb-1">
                    Challenge
                  </p>
                  <p className="text-foreground text-lg">{featuredStudy.challenge}</p>
                </div>

                <div className="border-l-4 border-accent pl-4">
                  <p className="text-sm text-muted-foreground uppercase tracking-wide font-semibold mb-1">
                    Result
                  </p>
                  <p className="text-foreground text-lg font-semibold">{featuredStudy.result}</p>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                {featuredStudy.metrics.map((metric, idx) => (
                  <div key={idx}>
                    <p className="text-accent font-bold text-2xl">{metric.value}</p>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Focus:</span> {featuredStudy.focus}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </ScrollReveal>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryStudies.map((study, index) => (
            <ScrollReveal key={index} direction="up">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group"
              >
                <div className="relative h-56 rounded-2xl overflow-hidden shadow-md mb-4">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-jakarta text-xl font-bold text-foreground mb-2">
                  {study.title}
                </h3>
                <p className="text-sm text-accent font-semibold mb-3">{study.location}</p>
                <p className="text-sm text-muted-foreground mb-4">{study.result}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
