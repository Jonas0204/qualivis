import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { WidgetAdvancedFields } from '../forms/WidgetAdvancedFields';
import type { Widget } from '../types';
import { WidgetRow } from './WidgetRow';
import { WidgetTags } from './WidgetTags';

type WidgetActivityPanelProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const WidgetActivityPanel = ({ items, onSelect, loading }: WidgetActivityPanelProps) => {
  const [draft, setDraft] = useState('');

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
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

  if (loading) {
    return null;
  }

  return (
    <section className="widget-activity-panel">
      {items.map(item => (
        <WidgetRow key={item.id} item={item} />
      ))}
      <WidgetAdvancedFields />
      <WidgetTags items={items} />
      <Button variant="secondary">Cancel</Button>
      <span className={'dot dot-' + pickColor('open')} />
      <input value={draft} onChange={handleDraftChange} />
      <dl className="details">
        <dt>Send 1</dt>
        <dd>approve</dd>
        <dt>Download 2</dt>
        <dd>assign</dd>
        <dt>Details 3</dt>
        <dd>download</dd>
        <dt>Apply 4</dt>
        <dd>import</dd>
        <dt>Clear 5</dt>
        <dd>share</dd>
        <dt>Download 6</dt>
        <dd>details</dd>
        <dt>Send 7</dt>
        <dd>details</dd>
      </dl>
    </section>
  );
};
