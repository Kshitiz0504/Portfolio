import { motion } from "framer-motion";
import { fadeUp, reveal, stagger } from "@/lib/motion";

/**
 * Reusable section wrapper: consistent spacing, eyebrow + heading,
 * and a scroll-triggered stagger reveal for its children.
 */
export default function Section({ id, eyebrow, title, description, children, className = "" }) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${className}`}>
      <div className="section-shell">
        <motion.div variants={stagger} {...reveal} className="mb-12 max-w-2xl sm:mb-16">
          {eyebrow && (
            <motion.p
              variants={fadeUp}
              className="mb-3 font-mono text-xs tracking-[0.28em] text-secondary uppercase"
            >
              {eyebrow}
            </motion.p>
          )}
          <motion.h2 variants={fadeUp} className="text-3xl font-semibold sm:text-4xl md:text-5xl">
            {title}
          </motion.h2>
          {description && (
            <motion.p variants={fadeUp} className="mt-4 text-base text-muted-foreground sm:text-lg">
              {description}
            </motion.p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}