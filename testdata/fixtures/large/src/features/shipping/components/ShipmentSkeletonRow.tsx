import { type ChangeEvent, useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { ShipmentPicker } from '../forms/ShipmentPicker';

type ShipmentSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ShipmentSkeletonRow = ({ label, size }: ShipmentSkeletonRowProps) => {
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <span className="shipment-skeleton-row">
      <ShipmentPicker />
      <Stack size="small" />
      <Tabs size="small" />
      <input value={draft} onChange={handleDraftChange} />
    </span>
  );
};
