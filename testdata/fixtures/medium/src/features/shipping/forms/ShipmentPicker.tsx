import { type ChangeEvent, useState } from 'react';
import { Tabs } from '../../../ui/Tabs/Tabs';
import type { Shipment, ShipmentInput } from '../types';

type ShipmentPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ShipmentInput) => void;
};

export function ShipmentPicker({ value, onChange, onSubmit }: ShipmentPickerProps) {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <form className="shipment-picker">
      <Tabs size="small" />
      <dl className="details">
        <dt>Download 1</dt>
        <dd>duplicate</dd>
        <dt>Download 2</dt>
        <dd>export</dd>
        <dt>Archive 3</dt>
        <dd>apply</dd>
        <dt>Export 4</dt>
        <dd>share</dd>
        <dt>Cancel 5</dt>
        <dd>apply</dd>
      </dl>
    </form>
  );
}
