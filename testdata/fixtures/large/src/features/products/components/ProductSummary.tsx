import { useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import { CategoryQuickView } from '../../catalog/dialogs/CategoryQuickView';
import type { Product } from '../types';
import { ProductColumnToggle } from './ProductColumnToggle';
import { ProductPriorityIcon } from './ProductPriorityIcon';
import { ProductTooltip } from './ProductTooltip';

type ProductSummaryProps = {
  item: Product;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ProductSummary({ item, onSelect, compact }: ProductSummaryProps) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="product-summary">
      <ProductColumnToggle />
      <ProductPriorityIcon label="Product priority icon" />
      <ProductTooltip label="Product tooltip" />
      <Stack size="small" />
      {open && <CategoryQuickView item={item} onClose={handleClose} />}
      <button type="button" onClick={handleNextPage}>Next</button>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Reject 1</dt>
        <dd>filter</dd>
        <dt>Details 2</dt>
        <dd>import</dd>
        <dt>Details 3</dt>
        <dd>approve</dd>
        <dt>Edit 4</dt>
        <dd>details</dd>
        <dt>Send 5</dt>
        <dd>print</dd>
        <dt>Approve 6</dt>
        <dd>reject</dd>
      </dl>
    </article>
  );
}
