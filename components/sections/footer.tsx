'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { MapPin } from 'lucide-react'

export function FooterSection() {
  const currentYear = new Date().getFullYear()
  const links = [
    { label: 'Services', href: '#services' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
  ]

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="font-jakarta font-bold text-2xl mb-2">OptiTravel</h3>
            <p className="text-sm text-primary-foreground/70">
              Data-driven tourism strategy for global destinations.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="font-jakarta font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="font-jakarta font-bold mb-4">Contact</h4>
            <p className="text-sm text-primary-foreground/70 mb-2">
              <a href="mailto:hello@optitravel.com" className="hover:text-accent transition-colors">
                hello@optitravel.com
              </a>
            </p>
            <p className="text-sm text-primary-foreground/70 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              San Francisco, CA
            </p>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-primary-foreground/10 mb-8" />

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-sm text-primary-foreground/70"
        >
          <p>&copy; {currentYear} OptiTravel Consulting. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}
