import React, { useState } from 'react';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';

export default function SupplierSortSelect({ value, onChange, onSubmit }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const parseFilters = (search) => {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  return (
    <form className="supplier-sort-select">
      <Tooltip>Details</Tooltip>
      {renderEmpty()}
    </form>
  );
}
