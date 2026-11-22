import { type ChangeEvent, type FormEvent, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { FormField } from '../../../ui/FormField/FormField';
import { StockItemChartPanel } from '../components/StockItemChartPanel';
import { StockItemDetailHeader } from '../components/StockItemDetailHeader';
import { StockItemPreview } from '../components/StockItemPreview';
import { StockItemSidebar } from '../components/StockItemSidebar';
import { StockItemToolbar } from '../components/StockItemToolbar';
import { StockItemForm } from '../forms/StockItemForm';
import { useStockItems } from '../hooks/useStockItems';

export default function StockItemDetailPage() {
  const { data, isLoading, error } = useStockItems();
  const items = data ?? [];
  const [draft, setDraft] = useState('');
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="stock-item-detail-page">
      <PageBreadcrumbs />
      {items.map(item => (
        <StockItemSidebar key={item.id} item={item} />
      ))}
      {items.map(item => (
        <StockItemDetailHeader key={item.id} item={item} />
      ))}
      <StockItemForm />
      <StockItemToolbar />
      <StockItemPreview item={items[0]} />
      {items.map(item => (
        <StockItemChartPanel key={item.id} item={item} />
      ))}
      <FormField variant="ghost" />
      <UserAvatar title="User avatar" />
      <input value={draft} onChange={handleDraftChange} />
      {renderEmpty()}
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </div>
  );
}
