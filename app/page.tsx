"use client"
import { HeroSection } from '@/components/sections/hero'
import { ServicesSection } from '@/components/sections/services'
import { CaseStudiesSection } from '@/components/sections/case-studies'
import { ApproachSection } from '@/components/sections/approach'
import { DataInsightsSection } from '@/components/sections/data-insights'
import { WhyOptiTravelSection } from '@/components/sections/why-optitravel'
import { LeadershipSection } from '@/components/sections/leadership'
import { CTASection } from '@/components/sections/cta'
import { FooterSection } from '@/components/sections/footer'
import { ProblemSection } from '@/components/sections/problem-section'
import { SolutionBento } from '@/components/sections/solution-bento'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <ProblemSection />
      <SolutionBento />
      <ApproachSection />
      <DataInsightsSection />
      <WhyOptiTravelSection />
      {/* <LeadershipSection /> */}
      <CTASection />
      <FooterSection />
    </main>
  );
}
