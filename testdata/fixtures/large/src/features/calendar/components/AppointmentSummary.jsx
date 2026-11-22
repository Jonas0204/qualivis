import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { Stack } from '../../../ui/Stack/Stack';
import { AppointmentSortSelect } from './AppointmentSortSelect';

export function AppointmentSummary({ item, onSelect, compact }) {
  const [sort, setSort] = useState('name');

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <article className="appointment-summary">
      <AppointmentSortSelect />
      <Button>Filter</Button>
      <Stack />
      <Spinner variant="ghost" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </article>
  );
}
