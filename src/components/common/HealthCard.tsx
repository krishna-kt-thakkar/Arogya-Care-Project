import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

interface HealthCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;   // kept for callers; the design uses one brand colour
  bgColor: string; // kept for callers
  onClick?: () => void;
  delay?: number;
}

const HealthCard: React.FC<HealthCardProps> = ({ title, description, icon: Icon, onClick, delay = 0 }) => {
  const still = useReducedMotion();
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="ui-card lift w-full flex items-start gap-4 text-start"
      initial={still ? false : { opacity: 0, rotateX: 12, y: 14 }}
      animate={{ opacity: 1, rotateX: 0, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(delay, 0.2) }}
      style={{ transformPerspective: 900 }}
    >
      <span className="tile shrink-0"><Icon className="h-6 w-6" aria-hidden="true" /></span>
      <span className="flex-1 min-w-0">
        <span className="block font-bold mb-1">{title}</span>
        <span className="block text-sm text-secondary-custom">{description}</span>
      </span>
      <ChevronRight className="h-5 w-5 shrink-0 text-secondary-custom rtl:rotate-180" aria-hidden="true" />
    </motion.button>
  );
};

export default HealthCard;
