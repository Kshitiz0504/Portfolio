import { motion } from "framer-motion";

/** Floating gradient blobs + grid — purely decorative, fixed behind content. */
const blobs = [
  { className: "left-[-10%] top-[-8%] size-[38rem] bg-primary/25", duration: 18, x: 60, y: 40 },
  { className: "right-[-12%] top-[22%] size-[32rem] bg-accent/20", duration: 22, x: -50, y: 60 },
  { className: "left-[20%] bottom-[-12%] size-[34rem] bg-secondary/20", duration: 26, x: 40, y: -50 },
];

export default function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {blobs.map((blob, index) => (
        <motion.div
          key={index}
          className={`absolute rounded-full blur-[110px] ${blob.className}`}
          animate={{ x: [0, blob.x, 0], y: [0, blob.y, 0] }}
          transition={{ duration: blob.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,color-mix(in_oklab,var(--primary)_18%,transparent),transparent_60%)]" />
    </div>
  );
}