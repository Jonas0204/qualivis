import { useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { TeamPicker } from '../../../shared/components/TeamPicker';
import { Divider } from '../../../ui/Divider/Divider';
import { FormField } from '../../../ui/FormField/FormField';
import { Switch } from '../../../ui/Switch/Switch';
import { StockItemHistory } from '../components/StockItemHistory';
import { StockItemSidebar } from '../components/StockItemSidebar';
import { StockItemStats } from '../components/StockItemStats';
import { StockItemSummary } from '../components/StockItemSummary';
import { useStockItems } from '../hooks/useStockItems';

export default function StockItemEditPage() {
  const { data, isLoading, error } = useStockItems();
  const items = data ?? [];
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="stock-item-edit-page">
      <PageContent>
        <StockItemSidebar item={items[0]} />
        <StockItemStats item={items[0]} />
        <StockItemSummary item={items[0]} />
        <StockItemHistory items={items} />
        <FormField variant="ghost" />
        <Divider size="small" />
        <Switch size="small" />
        <TeamPicker title="Team picker" />
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
      </PageContent>
    </div>
  );
}
