import { useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { LastUpdated } from '../../../shared/components/LastUpdated';
import { PermissionGate } from '../../../shared/components/PermissionGate';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Stack } from '../../../ui/Stack/Stack';
import { ProductDetailHeader } from '../components/ProductDetailHeader';
import { ProductEmptyState } from '../components/ProductEmptyState';
import { ProductPreview } from '../components/ProductPreview';
import { ProductToolbar } from '../components/ProductToolbar';
import { ProductForm } from '../forms/ProductForm';
import { useProducts } from '../hooks/useProducts';

export default function ProductDetailPage() {
  const { data, isLoading, error } = useProducts();
  const items = data ?? [];
  const [page, setPage] = useState(0);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="product-detail-page">
      <PageContent>
        <ProductDetailHeader item={items[0]} />
        <ProductToolbar />
        <ProductForm />
        <ProductEmptyState label="Product empty state" />
        {items.map(item => (
          <ProductPreview key={item.id} item={item} />
        ))}
        <Stack />
        <Spinner />
        <PermissionGate />
        <LastUpdated title="Last updated" />
        <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      </PageContent>
    </div>
  );
}
