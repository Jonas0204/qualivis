import { type ReactNode } from 'react';
import { Inline } from '../Inline/Inline';

type StepProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Step({ children, variant, size }: StepProps) {
  return (
    <div className="step">
      <Inline />
      {children}
    </div>
  );
}
