import { type ReactNode, useState } from 'react';
import { ColorPicker } from '../ColorPicker/ColorPicker';
import { Portal } from '../Portal/Portal';

type CardHeaderProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function CardHeader({ children, variant, size }: CardHeaderProps) {
  const [attempts, setAttempts] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <div className="card-header">
      <Portal />
      <ColorPicker />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      {children}
    </div>
  );
}
