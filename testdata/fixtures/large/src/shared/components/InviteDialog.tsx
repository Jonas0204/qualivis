import { useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Select } from '../../ui/Select/Select';
import { Stack } from '../../ui/Stack/Stack';
import { TeamPicker } from './TeamPicker';

type InviteDialogProps = {
  title?: string;
  compact?: boolean;
};

export function InviteDialog({ title, compact }: InviteDialogProps) {
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <div className="invite-dialog">
      <TeamPicker title="Team picker" />
      <Stack />
      <Select size="small" />
      <Button>Apply</Button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </div>
  );
}
