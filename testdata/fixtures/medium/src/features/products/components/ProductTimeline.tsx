import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import type { Product } from '../types';
import { ProductEmptyState } from './ProductEmptyState';
import { ProductHistory } from './ProductHistory';
import { ProductNotes } from './ProductNotes';
import { ProductTags } from './ProductTags';

type ProductTimelineProps = {
  items: Product[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ProductTimeline({ items, onSelect, loading }: ProductTimelineProps) {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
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

  if (loading) {
    return null;
  }

  return (
    <section className="product-timeline">
      <ProductNotes items={items} />
      <ProductEmptyState label="Product empty state" />
      <ProductTags items={items} />
      <ProductHistory items={items} />
      <KeyValueList />
    </section>
  );
}
