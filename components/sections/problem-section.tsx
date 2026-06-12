import { motion } from "framer-motion";
import {
  Banknote,
  Filter,
  AlertTriangle,
  Workflow,
  FileWarning,
  Gauge,
} from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

const problems = [
  {
    icon: Banknote,
    title: "High Customer Acquisition Costs",
    body: "Marketing spend climbs while booking conversion plateaus — every new guest costs more than the last.",
  },
  {
    icon: Filter,
    title: "Poor Lead Quality & Weak Nurturing",
    body: "Sales teams burn time on tire-kickers while high-intent enquiries go cold in the inbox.",
  },
  {
    icon: AlertTriangle,
    title: "Manual, Error-Prone Operations",
    body: "Itinerary mistakes, double-bookings, and rate errors quietly erode trust and margin.",
  },
  {
    icon: Workflow,
    title: "Disconnected Tools & Workflows",
    body: "CRM, booking engine, and accounting don't talk — staff re-key data and reports lag reality.",
  },
  {
    icon: FileWarning,
    title: "Margin Leakage from Weak Contracts",
    body: "Supplier terms favour the wrong side; loose commercial structures shave points off every booking.",
  },
  {
    icon: Gauge,
    title: "Slow Response to Market Shifts",
    body: "By the time you spot a demand or pricing change, the competitive window has already closed.",
  },
];

export function ProblemSection() {
  return (
    <section
      aria-labelledby="problem-heading"
      className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          id="problem-heading"
          eyebrow="The Problem"
          title="Tourism Businesses Lose Revenue Every Day"
          kicker="Six leaks we see in nearly every tourism SME — and exactly where the money goes."
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map(({ icon: Icon, title, body }) => (
            <motion.article
              key={title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-accent/80 transition-shadow hover:shadow-accent">
              <div
                aria-hidden
                className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/0 blur-2xl transition-colors duration-300 group-hover:bg-accent/15"
              />
              <div className="relative">
                <div className="inline-grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
