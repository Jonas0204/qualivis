import { useState } from 'react';
import { JsonViewer } from '../../../shared/components/JsonViewer';
import { FormField } from '../../../ui/FormField/FormField';
import { Icon } from '../../../ui/Icon/Icon';
import { Stack } from '../../../ui/Stack/Stack';
import { ProductCard } from '../../products/components/ProductCard';
import { PriceListImportDialog } from '../dialogs/PriceListImportDialog';
import type { PriceList } from '../types';
import { PriceListComments } from './PriceListComments';
import { PriceListTags } from './PriceListTags';

type PriceListTimelineProps = {
  items: PriceList[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function PriceListTimeline({ items, onSelect, loading }: PriceListTimelineProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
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

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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
    <section className="price-list-timeline">
      <PriceListTags items={items} />
      <PriceListComments items={items} />
      {open && <PriceListImportDialog item={items[0]} onClose={handleClose} />}
      <Icon variant="ghost" />
      <Stack variant="ghost" />
      <FormField size="small" />
      <JsonViewer title="Json viewer" />
      {items.map(item => (
        <ProductCard key={item.id} item={item} />
      ))}
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
