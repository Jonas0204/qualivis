import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { Text } from '../../../ui/Text/Text';
import { ProductActivityPanel } from '../components/ProductActivityPanel';
import { ProductDetailHeader } from '../components/ProductDetailHeader';
import { ProductEmptyState } from '../components/ProductEmptyState';
import { ProductTabs } from '../components/ProductTabs';
import { ProductForm } from '../forms/ProductForm';
import { ProductGeneralFields } from '../forms/ProductGeneralFields';
import { useProducts } from '../hooks/useProducts';

export default function ProductEditPage() {
  const { data, isLoading, error } = useProducts();
  const items = data ?? [];
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    document.title = 'Product edit page';
  }, []);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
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
        <PageHeader title="Page header" />
        <PageBreadcrumbs title="Page breadcrumbs" />
        <ProductForm />
        <ProductDetailHeader item={items[0]} />
        <ProductActivityPanel items={items} />
        <ProductTabs />
        <ProductEmptyState label="Product empty state" />
        <ProductGeneralFields />
        <Text size="small">Apply</Text>
        <StatCard />
        <TableCell size="small" />
        <UserAvatar />
        {renderEmpty()}
      </PageContent>
    </div>
  );
}
