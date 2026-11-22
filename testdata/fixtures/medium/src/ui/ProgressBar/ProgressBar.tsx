import { memo, type ReactNode } from 'react';

type ProgressBarProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const ProgressBar = memo(function ProgressBar({ children, variant, size }: ProgressBarProps) {
  return (
    <div className="progress-bar">
      {children}
    </div>
  );
});
