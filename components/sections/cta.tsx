'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function CTASection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-8"
        >
          <div>
            <h2 className="font-jakarta text-4xl font-bold mb-4">
              Ready to Transform Your Destination?
            </h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Let&apos;s discuss how OptiTravel can unlock growth and sustainable tourism success for your organization.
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
              className="bg-accent hover:bg-accent/90 text-white font-semibold px-8"
            >
              <Link href="mailto:hello@optitravel.com">Get in Touch</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary font-semibold px-8"
            >
              <Link href="#services">Learn More</Link>
            </Button>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-8 justify-center text-sm pt-8 border-t border-primary-foreground/20"
          >
            <div>
              <p className="font-semibold mb-1">Email</p>
              <a href="mailto:hello@optitravel.com" className="text-primary-foreground/80 hover:text-accent transition-colors">
                hello@optitravel.com
              </a>
            </div>
            <div>
              <p className="font-semibold mb-1">Phone</p>
              <a href="tel:+1-555-0123" className="text-primary-foreground/80 hover:text-accent transition-colors">
                +1 (555) 0123
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
