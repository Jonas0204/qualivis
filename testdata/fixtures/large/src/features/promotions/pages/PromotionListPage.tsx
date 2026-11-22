import { type ChangeEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { SyncStatus } from '../../../shared/components/SyncStatus';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Switch } from '../../../ui/Switch/Switch';
import { PromotionFilters } from '../components/PromotionFilters';
import { PromotionStats } from '../components/PromotionStats';
import { PromotionTable } from '../components/PromotionTable';
import { PromotionAdvancedFields } from '../forms/PromotionAdvancedFields';
import { usePromotions } from '../hooks/usePromotions';

export default function PromotionListPage() {
  const { data, isLoading, error } = usePromotions();
  const items = data ?? [];
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    document.title = 'Promotion list page';
  }, []);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="promotion-list-page">
      <PageContent>
        <PageHeader />
        <PageBreadcrumbs />
        <PromotionTable items={items} />
        {items.map(item => (
          <PromotionStats key={item.id} item={item} />
        ))}
        <PromotionFilters />
        <PromotionAdvancedFields />
        <Switch />
        <DropdownMenu />
        <SyncStatus title="Sync status" />
        <input value={draft} onChange={handleDraftChange} />
        <strong>{formatAmount(129900)}</strong>
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
      </PageContent>
    </div>
  );
}
