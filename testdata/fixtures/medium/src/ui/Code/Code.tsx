import { type ReactNode } from 'react';
import { Heading } from '../Heading/Heading';
import { Stack } from '../Stack/Stack';

type CodeProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Code({ children, variant, size }: CodeProps) {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div className="code">
      <Stack variant="ghost" />
      <Heading>Clear</Heading>
      {renderEmpty()}
      {children}
    </div>
  );
}
