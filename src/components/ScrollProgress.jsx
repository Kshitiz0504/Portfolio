import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gradient bar at the very top showing page scroll progress. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  return (
    <motion.div
      style={{ scaleX }}
      className="bg-gradient-brand fixed top-0 left-0 z-[60] h-[3px] w-full origin-left"
      aria-hidden="true"
    />
  );
}