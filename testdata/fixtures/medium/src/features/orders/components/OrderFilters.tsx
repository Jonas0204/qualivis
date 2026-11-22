import { type ChangeEvent, useState } from 'react';
import { DashboardGrid } from '../../../shared/components/DashboardGrid';
import { SyncStatus } from '../../../shared/components/SyncStatus';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { OrderAdvancedFields } from '../forms/OrderAdvancedFields';
import type { Order, OrderInput } from '../types';
import { OrderComments } from './OrderComments';

type OrderFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: OrderInput) => void;
};

export function OrderFilters({ value, onChange, onSubmit }: OrderFiltersProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <form className="order-filters">
      <OrderComments items={[]} />
      <OrderAdvancedFields />
      <Button size="small">Edit</Button>
      <Stack variant="ghost" />
      <SyncStatus title="Sync status" />
      <DashboardGrid title="Dashboard grid" />
      <input value={draft} onChange={handleDraftChange} />
    </form>
  );
}
