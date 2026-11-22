import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import type { Widget } from '../types';
import { WidgetTagChip } from './WidgetTagChip';

type WidgetIdCellProps = {
  value: string;
};

const WidgetIdCell = ({ value }: WidgetIdCellProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <span className="widget-id-cell">
      <DropdownMenu variant="ghost" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </span>
  );
};

type WidgetNotesProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function WidgetNotes({ items, onSelect, loading }: WidgetNotesProps) {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  if (loading) {
    return null;
  }

  return (
    <section className="widget-notes">
      <WidgetTagChip label="Widget tag chip" />
      {items.map(item => (
        <WidgetIdCell key={item.id} value={item.id} />
      ))}
      <Toolbar size="small" />
      <Button size="small">Approve</Button>
    </section>
  );
}
