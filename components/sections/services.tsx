'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/animations/scroll-reveal'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const services = [
  {
    title: 'Strategic Analytics',
    description:
      'Deep-dive analysis of tourism markets, visitor flows, and economic impact to inform strategic decisions and unlock growth opportunities.',
    image: '/images/mountain-park.png',
  },
  {
    title: 'Growth Planning',
    description:
      'Custom roadmaps for sustainable tourism development aligned with destination goals and market opportunities.',
    image: '/images/luxury-hotel.png',
  },
  {
    title: 'Stakeholder Engagement',
    description:
      'Workshops and collaborative programs to build consensus and drive implementation across tourism ecosystems.',
    image: '/images/cultural-tourism.png',
  },
  {
    title: 'Innovation Strategy',
    description:
      'Emerging technologies and sustainable practices to enhance visitor experiences and operational efficiency.',
    image: '/images/adventure-tourism.png',
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="mb-16 text-center">
            <h2 className="font-jakarta text-4xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tourism solutions tailored to your destination&apos;s unique needs
            </p>
          </div>
        </ScrollReveal>

        {/* Services - Alternating layout */}
        <div className="space-y-20">
          {services.map((service, index) => (
            <ScrollReveal
              key={index}
              direction={index % 2 === 0 ? 'left' : 'right'}
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
              >
                {/* Image - alternates position */}
                <motion.div
                  className={index % 2 === 1 ? 'md:order-2' : ''}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div
                  className={index % 2 === 1 ? 'md:order-1' : ''}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h3 className="font-jakarta text-3xl font-bold text-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <Button
                    asChild
                    className="bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-2"
                  >
                    <Link href="#contact">Learn More</Link>
                  </Button>
                </motion.div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
