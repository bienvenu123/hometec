import { motion } from 'framer-motion';

/**
 * Scroll-reveal wrapper. Fades + lifts children into view once.
 * Respects prefers-reduced-motion via Framer Motion's reducedMotion setting.
 */
function Reveal({ children, delay = 0, y = 24, className, as = 'div' }) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

export default Reveal;
