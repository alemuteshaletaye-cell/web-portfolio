import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: '0% 50%',
        background: 'linear-gradient(90deg, #646973 0%, #BBCCD7 55%, #FFFFFF 100%)',
      }}
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] opacity-85"
    />
  );
}
