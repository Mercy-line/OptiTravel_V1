'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/animations/scroll-reveal'
import { AnimatedCard } from '@/components/animations/animated-card'
import { BarChart3, TrendingUp, Users, Lightbulb } from 'lucide-react'

const services = [
  {
    icon: BarChart3,
    title: 'Strategic Analytics',
    description:
      'Deep-dive analysis of tourism markets, visitor flows, and economic impact to inform strategic decisions.',
    image: '/images/mountain-park.png',
  },
  {
    icon: TrendingUp,
    title: 'Growth Planning',
    description:
      'Custom roadmaps for sustainable tourism development aligned with destination goals and market opportunities.',
    image: '/images/luxury-hotel.png',
  },
  {
    icon: Users,
    title: 'Stakeholder Engagement',
    description:
      'Workshops and collaborative programs to build consensus and drive implementation across tourism ecosystems.',
    image: '/images/cultural-tourism.png',
  },
  {
    icon: Lightbulb,
    title: 'Innovation Strategy',
    description:
      'Emerging technologies and sustainable practices to enhance visitor experiences and operational efficiency.',
    image: '/images/adventure-tourism.png',
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent border border-accent/20 mb-4"
            >
              Our Services
            </motion.div>
            <h2 className="font-jakarta text-4xl font-bold text-foreground text-balance mb-6">
              Comprehensive Tourism Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We deliver integrated services designed to accelerate tourism growth and build resilient
              destination strategies.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <AnimatedCard key={index} index={index} delay={0.2}>
                <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <motion.div whileHover={{ scale: 1.1 }} className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-accent" />
                </motion.div>
                <h3 className="font-jakarta font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </AnimatedCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
