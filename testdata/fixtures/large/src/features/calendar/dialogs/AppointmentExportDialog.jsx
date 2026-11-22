import { useEffect, useState } from 'react';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { AppointmentTagChip } from '../components/AppointmentTagChip';

export function AppointmentExportDialog({ item, onClose, onConfirm }) {
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
  };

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
    <div role="dialog" className="appointment-export-dialog">
      <AppointmentTagChip label="Appointment tag chip" />
      <Toolbar size="small" />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </div>
  );
}
