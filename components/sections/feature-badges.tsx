'use client'

import { motion } from 'framer-motion'
import { Users, TrendingUp, Globe, Award } from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Expert Team',
    description: '200+ consultants',
  },
  {
    icon: TrendingUp,
    title: 'Proven Results',
    description: '45+ destinations',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: '6 continents',
  },
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Industry leading',
  },
]

export function FeatureBadges() {
  return (
    <div className="flex flex-wrap gap-4 justify-center md:justify-start items-center">
      {features.map((feature, index) => {
        const Icon = feature.icon
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="flex items-center gap-3 bg-primary rounded-full px-6 py-4 shadow-lg"
          >
            <div className="flex-shrink-0">
              <Icon className="w-6 h-6 text-accent" />
            </div>
            <div className="flex flex-col">
              <p className="text-sm font-semibold text-primary-foreground">{feature.title}</p>
              <p className="text-xs text-primary-foreground/80">{feature.description}</p>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
