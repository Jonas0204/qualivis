import { memo, useState } from 'react';
import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Card } from '../../../ui/Card/Card';
import { NotificationPicker } from '../forms/NotificationPicker';

type NotificationLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const NotificationLink = memo(function NotificationLink({ label, size }: NotificationLinkProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <span className="notification-link">
      <NotificationPicker />
      <Card />
      <TrendIndicator />
      <UserAvatar />
    </span>
  );
});
