import { Alert } from '../../../ui/Alert/Alert';
import { Button } from '../../../ui/Button/Button';
import { StockItemSearchInput } from '../forms/StockItemSearchInput';
import type { StockItem } from '../types';
import { StockItemIdCell } from './cells/StockItemIdCell';
import { StockItemSkeletonRow } from './StockItemSkeletonRow';

type StockItemHistoryProps = {
  items: StockItem[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function StockItemHistory({ items, onSelect, loading }: StockItemHistoryProps) {
  if (loading) {
    return null;
  }

  return (
    <section className="stock-item-history">
      <StockItemSearchInput />
      <StockItemIdCell value="–" />
      <StockItemSkeletonRow label="Stock item skeleton row" />
      <Alert variant="secondary">Reject</Alert>
      <Button size="small">Export</Button>
    </section>
  );
}
