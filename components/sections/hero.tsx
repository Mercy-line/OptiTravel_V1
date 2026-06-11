'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-background via-background to-background/95 pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(0, 179, 166, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(79, 195, 247, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(0, 179, 166, 0.15) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 pt-20">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-block rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent border border-accent/20"
              >
                Strategic Tourism Consultancy
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="font-jakarta text-5xl font-bold leading-tight text-foreground lg:text-6xl text-balance"
              >
                Data-Driven Tourism Growth
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="text-lg text-muted-foreground max-w-md"
              >
                We partner with tourism destinations and organizations to unlock strategic growth through data analysis, innovation, and proven methodologies.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap gap-4"
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-white font-semibold"
                >
                  <Link href="#approach">Explore Our Approach</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-border hover:bg-muted text-foreground"
                >
                  <Link href="#case-studies">View Case Studies</Link>
                </Button>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="grid grid-cols-2 gap-6 pt-8"
              >
                <div>
                  <div className="text-3xl font-bold text-accent">50+</div>
                  <p className="text-sm text-muted-foreground">Destinations Transformed</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent">$2.3B</div>
                  <p className="text-sm text-muted-foreground">Tourism Revenue Impacted</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right visual element */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="hidden lg:flex items-center justify-center"
          >
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full h-96"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent to-secondary opacity-20 blur-3xl" />
              <div className="absolute inset-0 rounded-2xl border border-accent/30" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, linear: true }}
                className="absolute top-8 left-8 w-16 h-16 rounded-lg border-2 border-accent/40"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, linear: true }}
                className="absolute bottom-8 right-8 w-12 h-12 rounded-full border-2 border-secondary/40"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
