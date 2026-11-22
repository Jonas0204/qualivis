import { useState } from 'react';
import { CopyableId } from '../../../shared/components/CopyableId';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { Button } from '../../../ui/Button/Button';
import type { Product, ProductInput } from '../types';
import { ProductAvatar } from './ProductAvatar';
import { ProductChartPanel } from './ProductChartPanel';
import { ProductHistory } from './ProductHistory';

type ProductFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ProductInput) => void;
};

export function ProductFilters({ value, onChange, onSubmit }: ProductFiltersProps) {
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <form className="product-filters">
      <ProductChartPanel />
      <ProductHistory items={[]} />
      <ProductAvatar label="Product avatar" />
      <Button size="small">Save</Button>
      <CopyableId />
      <DateRangeFilter />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      {renderCount(3)}
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>print</dd>
        <dt>Delete 2</dt>
        <dd>import</dd>
        <dt>Import 3</dt>
        <dd>export</dd>
        <dt>Import 4</dt>
        <dd>download</dd>
        <dt>Cancel 5</dt>
        <dd>archive</dd>
      </dl>
    </form>
  );
}
