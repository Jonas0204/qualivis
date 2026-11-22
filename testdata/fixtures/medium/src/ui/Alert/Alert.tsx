import { type ReactNode } from 'react';

type AlertProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Alert({ children, variant, size }: AlertProps) {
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
    <div className="alert">
      <span className={'dot dot-' + pickColor('open')} />
      {children}
    </div>
  );
}
