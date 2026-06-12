import { motion } from "framer-motion";
import {
  Magnet,
  Target,
  Cog,
  FileSpreadsheet,
  Network,
  LineChart,
} from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

const items = [
  {
    icon: Magnet,
    title: "Lead Generation Optimization",
    body: "Attract better-quality leads and reduce wasted acquisition spend.",
    outcome:
      "Example: rebuilt paid funnel for a safari operator → 28% lower CAC in 90 days.",
    span: "lg:col-span-2",
  },
  {
    icon: Target,
    title: "Predictive Lead Scoring",
    body: "Identify the prospects most likely to convert so your team focuses on the right opportunities.",
    outcome:
      "Example: scoring model surfaced top 20% of leads driving 64% of revenue.",
    span: "",
  },
  {
    icon: Cog,
    title: "Operations Optimization",
    body: "Streamline processes, reduce errors, and improve internal efficiency.",
    outcome: "Example: itinerary build time cut from 3 hours to 35 minutes.",
    span: "",
  },
  {
    icon: FileSpreadsheet,
    title: "Contract & Rate Analysis",
    body: "Review supplier terms and commercial structures to protect and improve margins.",
    outcome:
      "Example: renegotiated lodge contracts recovered 6.5 margin points.",
    span: "",
  },
  {
    icon: Network,
    title: "Systems Integration",
    body: "Connect the tools and workflows that keep your business organized and scalable.",
    outcome:
      "Example: CRM + booking engine + accounting unified into one source of truth.",
    span: "",
  },
  {
    icon: LineChart,
    title: "Rate Optimization",
    body: "Align pricing logic with demand signals to reduce revenue leakage.",
    outcome:
      "Example: dynamic rate rules added 11% to high-season revenue per booking.",
    span: "lg:col-span-2",
  },
];

export function SolutionBento() {
  return (
    <section
      aria-labelledby="solution-heading"
      className="bg-muted/60 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          id="solution-heading"
          eyebrow="The Solution"
          title="How OptiTravel Helps Tourism SMEs Scale"
          kicker="Six pillars, applied to your business — not a generic playbook."
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, body, outcome, span }) => (
            <motion.article
              key={title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className={`group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-(--shadow-card) transition-all duration-300 hover:shadow-(--shadow-card-hover) ${span}`}>
              <div className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-linear-to-br from-accent/50 to-accent/90text-white shadow-accent">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {body}
              </p>
              <div className="mt-4 grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <div className="rounded-xl border border-(--color-teal)/20 bg-(--color-teal)/5 p-3 text-xs leading-relaxed text-foreground">
                    <span className="eyebrow mr-1.5 text-(--color-teal)">
                      Outcome
                    </span>
                    {outcome}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
