import { useEffect, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Text } from '../../../ui/Text/Text';
import { AppointmentAttachmentItem } from './AppointmentAttachmentItem';
import { AppointmentAvatar } from './AppointmentAvatar';
import { AppointmentSkeletonRow } from './AppointmentSkeletonRow';

export const AppointmentCard = ({ item, onSelect, compact }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  const pickColor = (status) => {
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

  return (
    <article className="appointment-card">
      <AppointmentSkeletonRow label="Appointment skeleton row" />
      <AppointmentAttachmentItem item={item} />
      <AppointmentAvatar label="Appointment avatar" />
      <IconButton variant="ghost" />
      <Badge size="small">Assign</Badge>
      <Text variant="secondary">Assign</Text>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <span className={'dot dot-' + pickColor('open')} />
    </article>
  );
};
