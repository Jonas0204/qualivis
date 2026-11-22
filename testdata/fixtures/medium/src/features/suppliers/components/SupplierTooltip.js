import React, { useEffect, useState } from 'react';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import SupplierSearchInput from '../forms/SupplierSearchInput';

const SupplierTooltip = ({ label, size }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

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
    <span className="supplier-tooltip">
      <SupplierSearchInput />
      <DropdownMenu />
    </span>
  );
};

export default SupplierTooltip;
