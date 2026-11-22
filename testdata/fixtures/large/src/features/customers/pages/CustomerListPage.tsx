import { useEffect } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PermissionGate } from '../../../shared/components/PermissionGate';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import { CustomerBulkActions } from '../components/CustomerBulkActions';
import { CustomerFilters } from '../components/CustomerFilters';
import { CustomerSidebar } from '../components/CustomerSidebar';
import { CustomerTable } from '../components/CustomerTable';
import { CustomerTags } from '../components/CustomerTags';
import { CustomerToolbar } from '../components/CustomerToolbar';
import { useCustomers } from '../hooks/useCustomers';

export default function CustomerListPage() {
  const { data, isLoading, error } = useCustomers();
  const items = data ?? [];

  useEffect(() => {
    document.title = 'Customer list page';
  }, []);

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

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="customer-list-page">
      <PageBreadcrumbs />
      <CustomerBulkActions />
      <CustomerTable items={items} />
      <CustomerToolbar />
      <CustomerFilters />
      {items.map(item => (
        <CustomerSidebar key={item.id} item={item} />
      ))}
      <CustomerTags items={items} />
      <Button variant="secondary">Archive</Button>
      <Divider />
      <PermissionGate title="Permission gate" />
    </div>
  );
}
