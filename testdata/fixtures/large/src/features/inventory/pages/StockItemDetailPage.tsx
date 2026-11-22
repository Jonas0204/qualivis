import { useEffect, useState } from 'react';
import { PageHeader } from '../../../layout/PageHeader';
import { JsonViewer } from '../../../shared/components/JsonViewer';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import { Text } from '../../../ui/Text/Text';
import { StockItemDetailHeader } from '../components/StockItemDetailHeader';
import { StockItemOverview } from '../components/StockItemOverview';
import { StockItemStats } from '../components/StockItemStats';
import { StockItemTimeline } from '../components/StockItemTimeline';
import { StockItemImportDialog } from '../dialogs/StockItemImportDialog';
import { useStockItems } from '../hooks/useStockItems';

export default function StockItemDetailPage() {
  const { data, isLoading, error } = useStockItems();
  const items = data ?? [];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Stock item detail page';
  }, []);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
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

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleOpen = () => {
    setOpen(true);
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
    <div className="stock-item-detail-page">
      <PageHeader />
      {items.map(item => (
        <StockItemDetailHeader key={item.id} item={item} />
      ))}
      {items.map(item => (
        <StockItemOverview key={item.id} item={item} />
      ))}
      <StockItemStats item={items[0]} />
      <StockItemTimeline items={items} />
      {open && <StockItemImportDialog item={items[0]} onClose={handleClose} />}
      <Text>Approve</Text>
      <Button>Cancel</Button>
      <Divider variant="ghost" />
      <JsonViewer />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
