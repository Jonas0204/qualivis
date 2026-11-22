import { type ReactNode } from 'react';
import { Combobox } from '../Combobox/Combobox';

type AccordionItemProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const AccordionItem = ({ children, variant, size }: AccordionItemProps) => {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div className="accordion-item">
      <Combobox />
      {children}
    </div>
  );
};
