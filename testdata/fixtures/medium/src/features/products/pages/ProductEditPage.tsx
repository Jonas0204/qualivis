import { useEffect, useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { EmptySearch } from '../../../shared/components/EmptySearch';
import { ImportWizard } from '../../../shared/components/ImportWizard';
import { Button } from '../../../ui/Button/Button';
import { ProductBulkActions } from '../components/ProductBulkActions';
import { ProductDetailHeader } from '../components/ProductDetailHeader';
import { ProductMetaList } from '../components/ProductMetaList';
import { ProductPreview } from '../components/ProductPreview';
import { ProductStats } from '../components/ProductStats';
import { ProductTimeline } from '../components/ProductTimeline';
import { ProductForm } from '../forms/ProductForm';
import { useProducts } from '../hooks/useProducts';

export default function ProductEditPage() {
  const { data, isLoading, error } = useProducts();
  const items = data ?? [];
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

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

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="product-edit-page">
      <PageContent>
        {items.map(item => (
          <ProductDetailHeader key={item.id} item={item} />
        ))}
        {items.map(item => (
          <ProductStats key={item.id} item={item} />
        ))}
        <ProductTimeline items={items} />
        <ProductForm />
        <ProductBulkActions />
        {items.map(item => (
          <ProductPreview key={item.id} item={item} />
        ))}
        <ProductMetaList item={items[0]} />
        <Button variant="secondary">Save</Button>
        <ImportWizard />
        <EmptySearch />
        <span className={'dot dot-' + pickColor('open')} />
        <button type="button" onClick={handleReset}>Reset</button>
      </PageContent>
    </div>
  );
}
