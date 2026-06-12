import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "gold" | "ghost" | "teal";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: Variant;
};

const variantClass: Record<Variant, string> = {
  gold: "bg-[var(--color-gold)] text-[var(--color-navy)] hover:brightness-105 shadow-[var(--shadow-glow-gold)]",
  teal: "bg-[var(--color-teal)] text-white hover:brightness-110 shadow-[var(--shadow-glow-teal)]",
  ghost:
    "bg-white/5 text-white border border-white/20 hover:bg-white/10 backdrop-blur-sm",
};

export function MagneticButton({
  children,
  variant = "gold",
  className,
  ...rest
}: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18 });
  const sy = useSpring(y, { stiffness: 200, damping: 18 });
  const reduced = useReducedMotion();

  return (
    <motion.button
      ref={ref}
      style={{ x: reduced ? 0 : sx, y: reduced ? 0 : sy }}
      onMouseMove={(e) => {
        if (reduced || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.2);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.2);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold transition-[filter,background] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-teal)] focus-visible:ring-offset-2",
        variantClass[variant],
        className,
      )}
      {...(rest as any)}>
      {children}
    </motion.button>
  );
}
