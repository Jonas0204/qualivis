import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { TextInput } from '../../../ui/TextInput/TextInput';
import ReportSkeletonRow from './ReportSkeletonRow';

const ReportEmptyState = ({ label, size }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <span className="report-empty-state">
      <ReportSkeletonRow label="Report skeleton row" />
      <Button size="small">Approve</Button>
      <TextInput />
      <Checkbox />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
};

export default ReportEmptyState;
