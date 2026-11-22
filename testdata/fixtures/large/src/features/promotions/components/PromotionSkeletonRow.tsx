import { useEffect, useState } from 'react';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { ProductStatusBadge } from '../../products/components/ProductStatusBadge';

type PromotionSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function PromotionSkeletonRow({ label, size }: PromotionSkeletonRowProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);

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

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="promotion-skeleton-row">
      <EmptyState size="small" />
      <ProductStatusBadge label="Product status badge" />
      <span className={'dot dot-' + pickColor('open')} />
      <dl className="details">
        <dt>Send 1</dt>
        <dd>apply</dd>
        <dt>Approve 2</dt>
        <dd>delete</dd>
        <dt>Edit 3</dt>
        <dd>clear</dd>
        <dt>Filter 4</dt>
        <dd>apply</dd>
        <dt>Approve 5</dt>
        <dd>archive</dd>
      </dl>
    </span>
  );
}
