import { type ReactNode } from 'react';
import { Spinner } from '../Spinner/Spinner';
import { TextInput } from '../TextInput/TextInput';

type ErrorStateProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function ErrorState({ children, variant, size }: ErrorStateProps) {
  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <div className="error-state">
      <TextInput variant="ghost" />
      <Spinner variant="ghost" />
      <span className={'dot dot-' + pickColor('open')} />
      {children}
    </div>
  );
}
