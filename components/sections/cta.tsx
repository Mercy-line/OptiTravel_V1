'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function CTASection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-b from-background via-background to-foreground">
      {/* Animated background */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 30% 50%, rgba(0, 179, 166, 0.3) 0%, transparent 40%), radial-gradient(circle at 70% 50%, rgba(79, 195, 247, 0.3) 0%, transparent 40%)',
        }}
      />

      <div className="mx-auto max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-8"
        >
          <div>
            <h2 className="font-jakarta text-5xl font-bold text-foreground text-balance mb-4">
              Ready to Transform Your Destination?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Let&apos;s discuss how MyTravel can unlock growth, resilience, and sustainable tourism success
              for your organization.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-6 text-base"
            >
              <Link href="mailto:hello@mytravel.com">Get in Touch</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-border hover:bg-muted text-foreground font-semibold px-8 py-6 text-base"
            >
              <Link href="#services">Explore Services</Link>
            </Button>
          </motion.div>

          {/* Quick contact info */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-8 justify-center text-sm text-muted-foreground pt-8"
          >
            <div>
              <p className="font-semibold text-foreground mb-1">Email</p>
              <a href="mailto:hello@mytravel.com" className="hover:text-accent transition-colors">
                hello@mytravel.com
              </a>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-1">Phone</p>
              <a href="tel:+1-555-0123" className="hover:text-accent transition-colors">
                +1 (555) 0123
              </a>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-1">Office</p>
              <p>San Francisco, CA</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
