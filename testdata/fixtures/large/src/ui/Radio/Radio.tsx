import { forwardRef, type ReactNode } from 'react';

type RadioProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Radio = forwardRef<HTMLElement, RadioProps>(({ children, variant, size }, ref) => {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <div className="radio" ref={ref}>
      {children}
    </div>
  );
});
