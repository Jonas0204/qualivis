import React, { useState } from 'react';
import { Spinner } from '../../../ui/Spinner/Spinner';

const ReportTagChip = ({ label, size }) => {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <span className="report-tag-chip">
      <Spinner />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </span>
  );
};

export default ReportTagChip;
