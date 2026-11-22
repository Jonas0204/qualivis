import { forwardRef, type ReactNode } from 'react';
import { Spinner } from '../Spinner/Spinner';

type TextAreaProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const TextArea = forwardRef<HTMLElement, TextAreaProps>(({ children, variant, size }, ref) => {
  return (
    <div className="text-area" ref={ref}>
      <Spinner variant="ghost" />
      {children}
    </div>
  );
});
