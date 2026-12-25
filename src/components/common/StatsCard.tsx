import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  color: string;   // kept for callers
  bgColor: string; // kept for callers
  delay?: number;
  suffix?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, suffix }) => (
  <div className="ui-card flex items-center justify-between gap-3">
    <div className="min-w-0">
      <p className="text-sm font-semibold text-secondary-custom mb-1">{title}</p>
      <p className="text-3xl font-bold">{value} {suffix && <span className="text-xs font-semibold text-secondary-custom">{suffix}</span>}</p>
    </div>
    <span className="tile shrink-0"><Icon className="h-6 w-6" aria-hidden="true" /></span>
  </div>
);

export default StatsCard;
