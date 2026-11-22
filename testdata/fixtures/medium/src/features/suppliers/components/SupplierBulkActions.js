import React, { useState } from 'react';
import { TagList } from '../../../shared/components/TagList';
import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { Stack } from '../../../ui/Stack/Stack';
import { TableRow } from '../../../ui/TableRow/TableRow';
import SupplierSearchInput from '../forms/SupplierSearchInput';
import SupplierHistory from './SupplierHistory';
import SupplierHistoryItem from './SupplierHistoryItem';

export default function SupplierBulkActions({ onAction, disabled }) {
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

  return (
    <div role="toolbar" className="supplier-bulk-actions">
      <SupplierHistory items={[]} />
      <SupplierHistoryItem />
      <SupplierSearchInput />
      <Stack size="small" />
      <TableRow size="small" />
      <TrendIndicator title="Trend indicator" />
      <TagList items={[]} />
    </div>
  );
}
