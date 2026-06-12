import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

type Props = {
  eyebrow?: string;
  title: string;
  kicker?: string;
  align?: "left" | "center";
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  kicker,
  align = "left",
  id,
}: Props) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
      }>
      {eyebrow ? (
        <motion.div variants={fadeUp} className="eyebrow mb-4">
          {eyebrow}
        </motion.div>
      ) : null}
      <motion.h2
        id={id}
        variants={fadeUp}
        className="text-3xl font-bold text-primary sm:text-4xl md:text-5xl">
        {title}
      </motion.h2>
      {kicker ? (
        <motion.p
          variants={fadeUp}
          className="mt-4 text-base text-muted-foreground sm:text-lg">
          {kicker}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
