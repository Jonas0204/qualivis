import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { AppointmentCommentItem } from './AppointmentCommentItem';
import { AppointmentSortSelect } from './AppointmentSortSelect';

export function AppointmentAttachments({ items, onSelect, loading }) {
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="appointment-attachments">
      <AppointmentSortSelect />
      {items.map(item => (
        <AppointmentCommentItem key={item.id} item={item} />
      ))}
      <Stack variant="ghost" />
      <Button size="small">Details</Button>
      <StatCard variant="ghost" />
      <button type="button" onClick={handleNextPage}>Next</button>
    </section>
  );
}
