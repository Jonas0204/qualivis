import { forwardRef, type ReactNode } from 'react';
import { Heading } from '../Heading/Heading';
import { Icon } from '../Icon/Icon';
import { Spinner } from '../Spinner/Spinner';

type ButtonProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Button = forwardRef<HTMLElement, ButtonProps>(({ children, variant, size }, ref) => {
  return (
    <div className="button" ref={ref}>
      <Spinner size="small" />
      <Icon />
      <Heading>Clear</Heading>
      {children}
    </div>
  );
});
