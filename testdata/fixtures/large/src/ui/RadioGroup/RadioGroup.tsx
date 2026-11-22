import { type FormEvent, memo, type ReactNode, useState } from 'react';
import { Radio } from '../Radio/Radio';

type RadioGroupProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const RadioGroup = memo(function RadioGroup({ children, variant, size }: RadioGroupProps) {
  const [draft, setDraft] = useState('');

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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <div className="radio-group">
      <Radio size="small" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      {children}
    </div>
  );
});
