import React from 'react';
import { Button } from '../../ui';

interface EmptyStateProps {
  icon: React.ElementType;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  color?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ icon: Icon, title, description, actionLabel, onAction, color = 'text-secondary-custom' }) => (
  <div className="flex flex-col items-center text-center py-12 px-4">
    <div className="tile mb-4"><Icon className={`h-10 w-10 ${color}`} aria-hidden="true" /></div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-secondary-custom max-w-sm mb-5">{description}</p>
    {actionLabel && onAction && <Button onClick={onAction}>{actionLabel}</Button>}
  </div>
);

export default EmptyState;
