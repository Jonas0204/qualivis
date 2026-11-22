import { useEffect, useState } from 'react';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { Icon } from '../../../ui/Icon/Icon';
import { Inline } from '../../../ui/Inline/Inline';
import { AppointmentAttachmentItem } from './AppointmentAttachmentItem';
import { AppointmentAttachments } from './AppointmentAttachments';

export const AppointmentOverview = ({ item, onSelect, compact }) => {
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSelect = (id) => {
    setSelected(id);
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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <article className="appointment-overview">
      <AppointmentAttachments items={[item]} />
      <AppointmentAttachmentItem item={item} />
      <Icon variant="ghost" />
      <Inline />
      <DatePicker size="small" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <span className="count">{formatCount(1250)}</span>
    </article>
  );
};
