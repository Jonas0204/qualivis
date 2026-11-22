import { forwardRef, type ReactNode } from 'react';

type TextInputProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(({ children, variant, size }, ref) => {
  return (
    <div className="text-input" ref={ref}>
      {children}
    </div>
  );
});
