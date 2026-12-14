import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Fades content up as it scrolls into view. With reduced motion switched on, the
 * movement is dropped and only a soft fade remains.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 0.8, delay, ease: [0.2, 0.75, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
