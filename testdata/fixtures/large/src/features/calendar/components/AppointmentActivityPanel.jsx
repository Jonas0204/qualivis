import { useState } from 'react';
import { TourStep } from '../../../shared/components/TourStep';
import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { AppointmentMetaList } from './AppointmentMetaList';

export function AppointmentActivityPanel({ items, onSelect, loading }) {
  const [sort, setSort] = useState('name');

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="appointment-activity-panel">
      <AppointmentMetaList item={items[0]} />
      <Button>Import</Button>
      <Icon size="small" />
      <TextInput size="small" />
      <TrendIndicator />
      <TourStep />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </section>
  );
}
