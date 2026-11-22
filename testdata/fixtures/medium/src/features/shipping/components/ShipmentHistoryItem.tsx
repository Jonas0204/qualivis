import { memo, useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import type { Shipment } from '../types';

type ShipmentHistoryItemProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ShipmentHistoryItem = memo(function ShipmentHistoryItem({ item, onSelect, compact }: ShipmentHistoryItemProps) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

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

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  if (!item) {
    return null;
  }

  return (
    <article className="shipment-history-item">
      <Card variant="ghost" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Share 1</dt>
        <dd>filter</dd>
        <dt>Reject 2</dt>
        <dd>print</dd>
        <dt>Reject 3</dt>
        <dd>approve</dd>
        <dt>Refresh 4</dt>
        <dd>approve</dd>
        <dt>Clear 5</dt>
        <dd>archive</dd>
        <dt>Share 6</dt>
        <dd>assign</dd>
        <dt>Import 7</dt>
        <dd>send</dd>
      </dl>
    </article>
  );
});
