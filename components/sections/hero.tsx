'use client'

import Image from 'next/image'
import { motion, stagger } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FeatureBadges } from './feature-badges'
import { ArrowRight, TrendingUp, Target } from 'lucide-react'
import { Activity } from 'react'
import { fadeIn, fadeUp } from '@/lib/motion'
import { MagneticButton } from '../ui/MagneticButton'

export function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/beach-resort.png"
          alt="Discover Your Perfect Destination"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/75" />
      </div>

      {/* Content */}
    <div className="relative mx-auto flex min-h-svh max-w-7xl flex-col justify-center px-6 pb-24 pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div variants={fadeIn} initial="hidden" animate="show">
            <motion.div variants={fadeUp} className="eyebrow mb-5 text-white">
              Tourism Growth Consultancy
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="text-4xl font-bold leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-[64px]"
            >
              Scale Your Tourism Business With{" "}
              <span className="bg-linear-to-r from-(--color-teal) to-(--color-sky) bg-clip-text text-transparent">
                Data-Driven Precision
              </span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-base text-white/75 sm:text-lg"
            >
              OptiTravel helps tourism SMEs reduce acquisition costs, qualify better leads, and
              streamline operations — so you grow without waste.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton variant="gold">
                Get a Growth Assessment
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <a
                href="#process"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
              >
                See How It Works
              </a>
            </motion.div>
          </motion.div>

          {/* Glass dashboard preview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass-card rounded-3xl p-5 shadow-2xl"
              style={{
                background: "rgba(255,255,255,0.11)",
                borderColor: "rgba(255,255,255,0.15)",
              }}
            >
              <div className="flex items-center justify-between text-xs text-white/70">
                <span className="eyebrow text-(--color-sky)">Live optimization</span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-(--color-teal)" />
                  Active
                </span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { icon: TrendingUp, label: "CAC", val: "-22%", tint: "text-accent" },
                  {
                    icon: Target,
                    label: "Lead Score",
                    val: "+38%",
                    tint: "text-accent",
                  },
                  {
                    icon: Activity,
                    label: "Ops Errors",
                    val: "-41%",
                    tint: "text-accent",
                  },
                ].map(({ icon: Icon, label, val, tint }) => (
                  <div key={label} className="rounded-xl bg-white/5 p-3">
                    <Icon className={`h-4 w-4 ${tint}`} aria-hidden children={undefined} />
                    <div className="mt-2 text-[10px] uppercase tracking-wider text-white/60">
                      {label}
                    </div>
                    <div className={`mt-0.5 text-lg font-bold ${tint}`}>{val}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl bg-white/5 p-3">
                <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-wider text-white/60">
                  <span>Funnel optimization</span>
                  <span className="text-(--color-teal)">Q3 → Q4</span>
                </div>
                <svg viewBox="0 0 240 60" className="h-14 w-full">
                  <defs>
                    <linearGradient id="spark" x1="0" x2="1">
                      <stop offset="0" stopColor="#00B3A6" />
                      <stop offset="1" stopColor="#4FC3F7" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,50 L30,42 L60,46 L90,30 L120,32 L150,20 L180,22 L210,10 L240,8"
                    fill="none"
                    stroke="url(#spark)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M0,50 L30,42 L60,46 L90,30 L120,32 L150,20 L180,22 L210,10 L240,8 L240,60 L0,60 Z"
                    fill="url(#spark)"
                    opacity="0.15"
                  />
                </svg>
              </div>
            </motion.div>
          </motion.div>
        </div>
</div>
      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <motion.div className="w-1 h-2 bg-white rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}
