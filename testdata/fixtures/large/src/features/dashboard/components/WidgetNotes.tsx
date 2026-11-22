import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { OrderCard } from '../../orders/components/OrderCard';
import type { Widget } from '../types';
import { WidgetColumnToggle } from './WidgetColumnToggle';
import { WidgetHistoryItem } from './WidgetHistoryItem';
import { WidgetNoteItem } from './WidgetNoteItem';

type WidgetNotesProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const WidgetNotes = ({ items, onSelect, loading }: WidgetNotesProps) => {
  const [query, setQuery] = useState('');

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="widget-notes">
      <WidgetColumnToggle />
      {items.map(item => (
        <WidgetNoteItem key={item.id} item={item} />
      ))}
      {items.map(item => (
        <WidgetHistoryItem key={item.id} item={item} />
      ))}
      <Button>Assign</Button>
      <TableCell size="small" />
      <Badge size="small">Clear</Badge>
      {items.map(item => (
        <OrderCard key={item.id} item={item} />
      ))}
      {renderEmpty()}
    </section>
  );
};
