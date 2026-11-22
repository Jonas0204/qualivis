import { type ReactNode } from 'react';

type IconProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Icon({ children, variant, size }: IconProps) {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div className="icon">
      <strong>{formatAmount(129900)}</strong>
      {children}
    </div>
  );
}
