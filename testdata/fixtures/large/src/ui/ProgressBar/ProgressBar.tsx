import { memo, type ReactNode } from 'react';

type ProgressBarProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const ProgressBar = memo(function ProgressBar({ children, variant, size }: ProgressBarProps) {
  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <div className="progress-bar">
      <span className={'dot dot-' + pickColor('open')} />
      {children}
    </div>
  );
});
