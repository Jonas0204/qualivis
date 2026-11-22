import { type FormEvent, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { EmptyState } from '../../ui/EmptyState/EmptyState';
import { FormField } from '../../ui/FormField/FormField';
import { Tooltip } from '../../ui/Tooltip/Tooltip';
import { KpiTile } from './KpiTile';
import { WidgetFrame } from './WidgetFrame';

type DashboardGridProps = {
  title?: string;
  compact?: boolean;
};

export const DashboardGrid = ({ title, compact }: DashboardGridProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <div className="dashboard-grid">
      <WidgetFrame title="Widget frame" />
      <KpiTile />
      <Button size="small">Duplicate</Button>
      <EmptyState size="small" />
      <FormField size="small" />
      <Tooltip>Save</Tooltip>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </div>
  );
};
