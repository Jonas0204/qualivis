import React, { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { StockItemStatusBadge } from '../../inventory/components/StockItemStatusBadge';
import DeletePurchaseOrderDialog from '../dialogs/DeletePurchaseOrderDialog';
import PurchaseOrderAdvancedFields from '../forms/PurchaseOrderAdvancedFields';
import PurchaseOrderCard from './PurchaseOrderCard';
import PurchaseOrderEmptyState from './PurchaseOrderEmptyState';

export default function PurchaseOrderDetailHeader({ item, onSelect, compact }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <article className="purchase-order-detail-header">
      <PurchaseOrderAdvancedFields />
      {open && <DeletePurchaseOrderDialog item={item} onClose={handleClose} />}
      <PurchaseOrderCard item={item} />
      <PurchaseOrderEmptyState label="Purchase order empty state" />
      <TableRow />
      <UserAvatar title="User avatar" />
      <StockItemStatusBadge label="Stock item status badge" />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Clear 1</dt>
        <dd>clear</dd>
        <dt>Reject 2</dt>
        <dd>refresh</dd>
        <dt>Filter 3</dt>
        <dd>approve</dd>
        <dt>Details 4</dt>
        <dd>import</dd>
        <dt>Edit 5</dt>
        <dd>details</dd>
        <dt>Delete 6</dt>
        <dd>cancel</dd>
      </dl>
    </article>
  );
}
