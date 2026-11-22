import { memo, type ReactNode } from 'react';
import { Text } from '../Text/Text';

type HeadingProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Heading = memo(function Heading({ children, variant, size }: HeadingProps) {
  return (
    <div className="heading">
      <Text>Details</Text>
      {children}
    </div>
  );
});
