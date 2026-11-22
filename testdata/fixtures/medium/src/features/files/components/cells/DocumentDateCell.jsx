import { useState } from 'react';
import { Icon } from '../../../../ui/Icon/Icon';

export function DocumentDateCell({ value }) {
  const [page, setPage] = useState(0);

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <span className="document-date-cell">
      <Icon variant="ghost" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </span>
  );
}
