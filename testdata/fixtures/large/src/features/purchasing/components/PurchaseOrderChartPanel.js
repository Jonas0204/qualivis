import React, { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { TableCell } from '../../../ui/TableCell/TableCell';
import PurchaseOrderActionsMenu from './PurchaseOrderActionsMenu';
import PurchaseOrderCommentItem from './PurchaseOrderCommentItem';
import PurchaseOrderSortSelect from './PurchaseOrderSortSelect';

export default function PurchaseOrderChartPanel({ item, onSelect, compact }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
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

  const handleOpen = () => {
    setOpen(true);
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <article className="purchase-order-chart-panel">
      <PurchaseOrderCommentItem item={item} />
      <PurchaseOrderSortSelect />
      <PurchaseOrderActionsMenu />
      <Button>Refresh</Button>
      <TableCell variant="ghost" />
      <Badge variant="secondary">Refresh</Badge>
      <button type="button" onClick={handleOpen}>Open</button>
      <strong>{formatAmount(129900)}</strong>
    </article>
  );
}
