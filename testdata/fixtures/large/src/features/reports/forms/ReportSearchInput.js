import React, { useState } from 'react';
import { Pagination } from '../../../ui/Pagination/Pagination';

export default function ReportSearchInput({ value, onChange, onSubmit }) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <form className="report-search-input">
      <Pagination />
    </form>
  );
}
