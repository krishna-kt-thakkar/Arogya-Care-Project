import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';

interface LoadingSpinnerProps {
  fullScreen?: boolean;
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = { sm: 32, md: 48, lg: 64 };

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ fullScreen = false, message, size = 'md' }) => {
  const { t } = useLanguage();
  // ProtectedRoute passes this English sentence.
  const text = message === undefined ? t('common.loading') : message === 'Checking your session...' ? t('common.session') : message;
  return (
    <div role="status" className={fullScreen ? 'spin-full' : 'spin-inline'}>
      <span className="spin" style={{ width: sizes[size], height: sizes[size] }} aria-hidden="true" />
      {text && <p>{text}</p>}
    </div>
  );
};

export default LoadingSpinner;
