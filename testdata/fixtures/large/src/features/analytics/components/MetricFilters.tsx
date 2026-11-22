import { useState } from 'react';
import { Table } from '../../../ui/Table/Table';
import { MetricQuickView } from '../dialogs/MetricQuickView';
import { MetricGeneralFields } from '../forms/MetricGeneralFields';
import { MetricSearchInput } from '../forms/MetricSearchInput';
import type { Metric, MetricInput } from '../types';
import { MetricAttachments } from './MetricAttachments';
import { MetricCard } from './MetricCard';

type MetricFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MetricInput) => void;
};

export const MetricFilters = ({ value, onChange, onSubmit }: MetricFiltersProps) => {
  const [open, setOpen] = useState(false);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="metric-filters">
      <MetricGeneralFields />
      {open && <MetricQuickView onClose={handleClose} />}
      <MetricCard />
      <MetricAttachments items={[]} />
      <MetricSearchInput />
      <Table variant="ghost" />
    </form>
  );
};
