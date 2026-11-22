import { useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { Icon } from '../../../ui/Icon/Icon';
import { Tag } from '../../../ui/Tag/Tag';
import { PromotionActivityPanel } from '../components/PromotionActivityPanel';
import { PromotionBulkActions } from '../components/PromotionBulkActions';
import { PromotionStats } from '../components/PromotionStats';
import { PromotionTimeline } from '../components/PromotionTimeline';
import { PromotionExportDialog } from '../dialogs/PromotionExportDialog';
import { usePromotions } from '../hooks/usePromotions';

export default function PromotionEditPage() {
  const { data, isLoading, error } = usePromotions();
  const items = data ?? [];
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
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

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="promotion-edit-page">
      <PageContent>
        <PageHeader title="Page header" />
        {items.map(item => (
          <PromotionStats key={item.id} item={item} />
        ))}
        <PromotionActivityPanel items={items} />
        <PromotionBulkActions />
        <PromotionTimeline items={items} />
        {open && <PromotionExportDialog item={items[0]} onClose={handleClose} />}
        <Tag>Apply</Tag>
        <Icon size="small" />
        {renderEmpty()}
        <button type="button" onClick={handleOpen}>Open</button>
        <dl className="details">
          <dt>Save 1</dt>
          <dd>print</dd>
          <dt>Export 2</dt>
          <dd>approve</dd>
          <dt>Details 3</dt>
          <dd>details</dd>
          <dt>Download 4</dt>
          <dd>refresh</dd>
          <dt>Clear 5</dt>
          <dd>export</dd>
          <dt>Delete 6</dt>
          <dd>share</dd>
        </dl>
      </PageContent>
    </div>
  );
}
