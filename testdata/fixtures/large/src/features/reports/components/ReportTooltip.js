import React, { useState } from 'react';
import { Text } from '../../../ui/Text/Text';
import ReportSkeletonRow from './ReportSkeletonRow';

const ReportTooltip = ({ label, size }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <span className="report-tooltip">
      <ReportSkeletonRow label="Report skeleton row" />
      <Text>Refresh</Text>
      <span className="count">{formatCount(1250)}</span>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </span>
  );
};

export default ReportTooltip;
