import { type ReactNode } from 'react';
import { ColorPicker } from '../ColorPicker/ColorPicker';
import { Inline } from '../Inline/Inline';

type TimelineItemProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function TimelineItem({ children, variant, size }: TimelineItemProps) {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div className="timeline-item">
      <Inline size="small" />
      <ColorPicker />
      {children}
    </div>
  );
}
