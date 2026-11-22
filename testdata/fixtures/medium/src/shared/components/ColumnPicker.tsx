import { useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Divider } from '../../ui/Divider/Divider';
import { IconButton } from '../../ui/IconButton/IconButton';
import { Tabs } from '../../ui/Tabs/Tabs';
import { PriorityBadge } from './PriorityBadge';
import { RichTextEditor } from './RichTextEditor';

type ColumnPickerProps = {
  title?: string;
  compact?: boolean;
};

export const ColumnPicker = ({ title, compact }: ColumnPickerProps) => {
  const [expanded, setExpanded] = useState(false);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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
    <div className="column-picker">
      <RichTextEditor />
      <PriorityBadge title="Priority badge" />
      <Divider />
      <Button variant="secondary">Approve</Button>
      <IconButton variant="ghost" />
      <Tabs size="small" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </div>
  );
};
