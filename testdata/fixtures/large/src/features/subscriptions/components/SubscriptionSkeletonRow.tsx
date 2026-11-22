import { memo, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Text } from '../../../ui/Text/Text';

type SubscriptionSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const SubscriptionSkeletonRow = memo(function SubscriptionSkeletonRow({ label, size }: SubscriptionSkeletonRowProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <span className="subscription-skeleton-row">
      <Text variant="secondary">Archive</Text>
      <Icon />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </span>
  );
});
