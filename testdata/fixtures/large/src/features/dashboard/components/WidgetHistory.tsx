import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { Icon } from '../../../ui/Icon/Icon';
import { Table } from '../../../ui/Table/Table';
import { Text } from '../../../ui/Text/Text';
import type { Widget } from '../types';
import { WidgetHistoryItem } from './WidgetHistoryItem';

type WidgetPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

function WidgetPriorityIcon({ label, size }: WidgetPriorityIconProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <span className="widget-priority-icon">
      <Text size="small">Refresh</Text>
      <Table size="small" />
      {renderCount(3)}
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
}

type WidgetHistoryProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const WidgetHistory = ({ items, onSelect, loading }: WidgetHistoryProps) => {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="widget-history">
      <WidgetPriorityIcon label="Widget priority icon" />
      {items.map(item => (
        <WidgetHistoryItem key={item.id} item={item} />
      ))}
      <Card size="small" />
      <Icon variant="ghost" />
    </section>
  );
};
