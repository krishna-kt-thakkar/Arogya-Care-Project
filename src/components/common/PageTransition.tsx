import React from 'react';
import Hero3D from './Hero3D';
import { motion, useReducedMotion } from 'framer-motion';
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const still = useReducedMotion();
  return <motion.div initial={still ? false : { opacity: 0, rotateX: 7, y: 24 }} animate={{ opacity: 1, rotateX: 0, y: 0, transitionEnd: { transform: 'none' } }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} style={{ transformPerspective: 1200 }} className="bg-brand-bg min-h-screen"><Hero3D />{children}</motion.div>;
}
