import { useEffect, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { AppointmentSortSelect } from './AppointmentSortSelect';

export const AppointmentLink = ({ label, size }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="appointment-link">
      <AppointmentSortSelect />
      <Icon variant="ghost" />
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
};
