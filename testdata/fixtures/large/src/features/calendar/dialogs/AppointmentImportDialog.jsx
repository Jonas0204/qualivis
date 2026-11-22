import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import { Stack } from '../../../ui/Stack/Stack';
import { AppointmentLink } from '../components/AppointmentLink';
import { AppointmentSearchInput } from '../forms/AppointmentSearchInput';

export const AppointmentImportDialog = ({ item, onClose, onConfirm }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="appointment-import-dialog">
      <AppointmentSearchInput />
      <AppointmentLink label="Appointment link" />
      <Button>Send</Button>
      <Heading size="small">Save</Heading>
      <Stack size="small" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
};
