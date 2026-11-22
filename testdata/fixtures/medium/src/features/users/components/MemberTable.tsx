import { useEffect, useState } from 'react';
import { PageTitle } from '../../../shared/components/PageTitle';
import { Icon } from '../../../ui/Icon/Icon';
import { Tag } from '../../../ui/Tag/Tag';
import { MemberQuickView } from '../dialogs/MemberQuickView';
import type { Member } from '../types';
import { MemberPreview } from './MemberPreview';
import { MemberRow } from './MemberRow';
import { MemberSortSelect } from './MemberSortSelect';

type MemberTableProps = {
  items: Member[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function MemberTable({ items, onSelect, loading }: MemberTableProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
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

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="member-table">
      {items.map(item => (
        <MemberPreview key={item.id} item={item} />
      ))}
      {items.map(item => (
        <MemberRow key={item.id} item={item} />
      ))}
      {open && <MemberQuickView item={items[0]} onClose={handleClose} />}
      <MemberSortSelect />
      <Icon size="small" />
      <Tag size="small">Refresh</Tag>
      <PageTitle title="Page title" />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
