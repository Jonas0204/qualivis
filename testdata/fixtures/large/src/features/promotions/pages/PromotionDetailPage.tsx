import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { PromotionAssignee } from '../components/PromotionAssignee';
import { PromotionBulkActions } from '../components/PromotionBulkActions';
import { PromotionStats } from '../components/PromotionStats';
import { PromotionTable } from '../components/PromotionTable';
import { PromotionTimeline } from '../components/PromotionTimeline';
import { PromotionToolbar } from '../components/PromotionToolbar';
import { usePromotions } from '../hooks/usePromotions';

export default function PromotionDetailPage() {
  const { data, isLoading, error } = usePromotions();
  const items = data ?? [];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    document.title = 'Promotion detail page';
  }, []);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleOpen = () => {
    setOpen(true);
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

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="promotion-detail-page">
      <PageContent>
        <PageHeader />
        <PageBreadcrumbs title="Page breadcrumbs" />
        <PromotionBulkActions />
        {items.map(item => (
          <PromotionStats key={item.id} item={item} />
        ))}
        <PromotionTimeline items={items} />
        <PromotionToolbar />
        <PromotionTable items={items} />
        <PromotionAssignee item={items[0]} />
        <Button variant="secondary">Clear</Button>
        <DropdownMenu variant="ghost" />
        <time>{formatDate('2024-03-01')}</time>
        {renderEmpty()}
        <button type="button" onClick={handleOpen}>Open</button>
        <span className="count">{formatCount(1250)}</span>
        <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      </PageContent>
    </div>
  );
}
