import { motion } from "framer-motion";

/**
 * Subtle animated backdrop for the hero section.
 * Uses slow-drifting, blurred blobs in the brand accent color so it reads
 * as motion/energy without competing with the headline copy.
 */
export const AnimatedHeroBackground = () => {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -top-32 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-brand/25 blur-[110px] dark:bg-brand/20"
        animate={{
          x: [0, 40, -30, 0],
          y: [0, 30, -20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-10 -left-24 h-[320px] w-[320px] rounded-full bg-blue-500/15 blur-[100px] dark:bg-blue-500/10"
        animate={{
          x: [0, 30, 0, -20, 0],
          y: [0, -20, 20, 0, 0],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-24 -right-24 h-[280px] w-[280px] rounded-full bg-brand/15 blur-[90px] dark:bg-brand/10"
        animate={{
          x: [0, -25, 15, 0],
          y: [0, 20, -15, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* Faint drifting grid, layered above the blobs, below the copy */}
      <motion.div
        className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom dark:border-b dark:border-slate-100/5"
        style={{ maskImage: "linear-gradient(to bottom, transparent, black)" }}
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Slow-rising particles for a touch of life */}
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-brand/60"
          style={{ left: `${8 + i * 9}%`, bottom: "-10px" }}
          animate={{ y: ["0%", "-620%"], opacity: [0, 0.7, 0] }}
          transition={{
            duration: 10 + (i % 4) * 3,
            repeat: Infinity,
            ease: "linear",
            delay: i * 1.1,
          }}
        />
      ))}
    </div>
  );
};
