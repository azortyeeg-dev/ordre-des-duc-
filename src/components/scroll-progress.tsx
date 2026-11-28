"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Fine barre dorée de progression du scroll, en haut de l'écran. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-gold-600 via-gold-400 to-bordeaux-600"
    />
  );
}
