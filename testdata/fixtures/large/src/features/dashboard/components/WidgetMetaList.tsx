import { type FormEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { TableRow } from '../../../ui/TableRow/TableRow';
import type { Widget } from '../types';
import { WidgetActionsMenu } from './WidgetActionsMenu';
import { WidgetAvatar } from './WidgetAvatar';

type WidgetMetaListProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WidgetMetaList({ item, onSelect, compact }: WidgetMetaListProps) {
  const [draft, setDraft] = useState('');
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  return (
    <article className="widget-meta-list">
      <WidgetAvatar label="Widget avatar" />
      <WidgetActionsMenu />
      <Button size="small">Download</Button>
      <Icon variant="ghost" />
      <TableRow />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </article>
  );
}
