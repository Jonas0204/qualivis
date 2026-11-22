import { type ChangeEvent, useEffect, useState } from 'react';
import { Modal } from '../../../ui/Modal/Modal';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { Text } from '../../../ui/Text/Text';
import { ArchiveSettingDialog } from '../dialogs/ArchiveSettingDialog';
import { SettingSearchInput } from '../forms/SettingSearchInput';
import type { Setting } from '../types';
import { SettingChartPanel } from './SettingChartPanel';
import { SettingCommentItem } from './SettingCommentItem';
import { SettingRow } from './SettingRow';

type SettingTimelineProps = {
  items: Setting[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const SettingTimeline = ({ items, onSelect, loading }: SettingTimelineProps) => {
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="setting-timeline">
      {items.map(item => (
        <SettingRow key={item.id} item={item} />
      ))}
      {open && <ArchiveSettingDialog item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <SettingChartPanel key={item.id} item={item} />
      ))}
      <SettingSearchInput />
      <SettingCommentItem item={items[0]} />
      <Skeleton />
      <Text size="small">Print</Text>
      <Modal size="small" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <input value={draft} onChange={handleDraftChange} />
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>delete</dd>
        <dt>Approve 2</dt>
        <dd>delete</dd>
        <dt>Download 3</dt>
        <dd>edit</dd>
        <dt>Duplicate 4</dt>
        <dd>assign</dd>
      </dl>
    </section>
  );
};
