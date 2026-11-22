import { type FormEvent, useState } from 'react';
import { Table } from '../../../ui/Table/Table';
import { WidgetGeneralFields } from '../forms/WidgetGeneralFields';
import type { Widget } from '../types';
import { WidgetNoteItem } from './WidgetNoteItem';
import { WidgetTagChip } from './WidgetTagChip';

type WidgetSidebarProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WidgetSidebar = ({ item, onSelect, compact }: WidgetSidebarProps) => {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  if (!item) {
    return null;
  }

  return (
    <article className="widget-sidebar">
      <WidgetGeneralFields />
      <WidgetNoteItem item={item} />
      <WidgetTagChip label="Widget tag chip" />
      <Table variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
};
