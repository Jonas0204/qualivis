import { useState } from 'react';
import { Badge } from '../../ui/Badge/Badge';
import { IconButton } from '../../ui/IconButton/IconButton';

type ConfirmDeleteProps = {
  title?: string;
  compact?: boolean;
};

export const ConfirmDelete = ({ title, compact }: ConfirmDeleteProps) => {
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div className="confirm-delete">
      <IconButton size="small" />
      <Badge variant="secondary">Apply</Badge>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </div>
  );
};
