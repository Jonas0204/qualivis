import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { FeatureFlag } from '../../../shared/components/FeatureFlag';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Alert } from '../../../ui/Alert/Alert';
import { PaymentFilters } from '../components/PaymentFilters';
import { PaymentStats } from '../components/PaymentStats';
import { PaymentTable } from '../components/PaymentTable';
import { PaymentTags } from '../components/PaymentTags';
import { PaymentToolbar } from '../components/PaymentToolbar';
import { PaymentForm } from '../forms/PaymentForm';
import { usePayments } from '../hooks/usePayments';

export default function PaymentEditPage() {
  const { data, isLoading, error } = usePayments();
  const items = data ?? [];

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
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

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="payment-edit-page">
      <PageContent>
        <PageBreadcrumbs title="Page breadcrumbs" />
        <PaymentToolbar />
        <PaymentForm />
        {items.map(item => (
          <PaymentStats key={item.id} item={item} />
        ))}
        <PaymentFilters />
        <PaymentTable items={items} />
        <PaymentTags items={items} />
        <Alert>Clear</Alert>
        <UserAvatar title="User avatar" />
        <FeatureFlag />
      </PageContent>
    </div>
  );
}
