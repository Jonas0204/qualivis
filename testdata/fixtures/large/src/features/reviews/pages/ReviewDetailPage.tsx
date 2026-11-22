import { useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageHeader } from '../../../layout/PageHeader';
import { Link } from '../../../ui/Link/Link';
import { Select } from '../../../ui/Select/Select';
import { ReviewDetailHeader } from '../components/ReviewDetailHeader';
import { ReviewOverview } from '../components/ReviewOverview';
import { ReviewTable } from '../components/ReviewTable';
import { ReviewForm } from '../forms/ReviewForm';
import { useReviews } from '../hooks/useReviews';

export default function ReviewDetailPage() {
  const { data, isLoading, error } = useReviews();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="review-detail-page">
      <PageHeader title="Page header" />
      <PageBreadcrumbs />
      {items.map(item => (
        <ReviewDetailHeader key={item.id} item={item} />
      ))}
      <ReviewForm />
      <ReviewOverview item={items[0]} />
      <ReviewTable items={items} />
      <Link variant="secondary">Export</Link>
      <Select />
      {renderEmpty()}
      <time>{formatDate('2024-03-01')}</time>
    </div>
  );
}
