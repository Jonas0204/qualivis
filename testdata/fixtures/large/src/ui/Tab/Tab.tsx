import { type ReactNode } from 'react';
import { Portal } from '../Portal/Portal';
import { Spinner } from '../Spinner/Spinner';

type TabProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Tab = ({ children, variant, size }: TabProps) => {
  return (
    <div className="tab">
      <Spinner size="small" />
      <Portal size="small" />
      {children}
    </div>
  );
};
