import { memo } from 'react';
import { Button } from '../../ui/Button/Button';
import { Card } from '../../ui/Card/Card';
import { Stack } from '../../ui/Stack/Stack';
import { Tooltip } from '../../ui/Tooltip/Tooltip';
import { NoteEditor } from './NoteEditor';

type NotesPanelProps = {
  title?: string;
  compact?: boolean;
};

export const NotesPanel = memo(function NotesPanel({ title, compact }: NotesPanelProps) {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div className="notes-panel">
      <NoteEditor />
      <Card />
      <Stack />
      <Tooltip>Cancel</Tooltip>
      <Button>Details</Button>
      <time>{formatDate('2024-03-01')}</time>
    </div>
  );
});
