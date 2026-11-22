import { type ReactNode } from 'react';
import { TextInput } from '../TextInput/TextInput';

type CardFooterProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function CardFooter({ children, variant, size }: CardFooterProps) {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div className="card-footer">
      <TextInput variant="ghost" />
      {children}
    </div>
  );
}
