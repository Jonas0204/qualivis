import { useState } from 'react';
import { UserPicker } from '../../../shared/components/UserPicker';
import { Pagination } from '../../../ui/Pagination/Pagination';
import type { Notification } from '../types';
import { NotificationLink } from './NotificationLink';

type NotificationHistoryProps = {
  items: Notification[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const NotificationHistory = ({ items, onSelect, loading }: NotificationHistoryProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="notification-history">
      <NotificationLink label="Notification link" />
      <Pagination />
      <UserPicker />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </section>
  );
};
