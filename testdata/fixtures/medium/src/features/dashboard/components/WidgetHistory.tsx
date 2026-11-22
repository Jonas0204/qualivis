import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import type { Widget } from '../types';
import { WidgetAttachmentItem } from './WidgetAttachmentItem';
import { WidgetNoteItem } from './WidgetNoteItem';

type WidgetHistoryProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function WidgetHistory({ items, onSelect, loading }: WidgetHistoryProps) {
  const [query, setQuery] = useState('');

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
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

  if (loading) {
    return null;
  }

  return (
    <section className="widget-history">
      {items.map(item => (
        <WidgetAttachmentItem key={item.id} item={item} />
      ))}
      {items.map(item => (
        <WidgetNoteItem key={item.id} item={item} />
      ))}
      <Button size="small">Approve</Button>
      <Icon size="small" />
      {renderEmpty()}
      <dl className="details">
        <dt>Approve 1</dt>
        <dd>clear</dd>
        <dt>Reject 2</dt>
        <dd>filter</dd>
        <dt>Edit 3</dt>
        <dd>details</dd>
        <dt>Details 4</dt>
        <dd>reject</dd>
      </dl>
    </section>
  );
}
