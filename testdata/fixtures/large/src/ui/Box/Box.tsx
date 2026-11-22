import { memo, type ReactNode } from 'react';

type BoxProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Box = memo(function Box({ children, variant, size }: BoxProps) {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <div className="box">
      <span className="count">{formatCount(1250)}</span>
      {children}
    </div>
  );
});
