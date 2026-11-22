import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { WarehouseQuickView } from '../dialogs/WarehouseQuickView';
import { WarehouseAdvancedFields } from '../forms/WarehouseAdvancedFields';
import { WarehouseDateCell } from './cells/WarehouseDateCell';
import { WarehouseTags } from './WarehouseTags';
import { WarehouseTooltip } from './WarehouseTooltip';

type WarehouseBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function WarehouseBulkActions({ onAction, disabled }: WarehouseBulkActionsProps) {
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="warehouse-bulk-actions">
      {open && <WarehouseQuickView onClose={handleClose} />}
      <WarehouseTags items={[]} />
      <WarehouseAdvancedFields />
      <WarehouseDateCell value="–" />
      <WarehouseTooltip label="Warehouse tooltip" />
      <Button variant="secondary">Save</Button>
      <Toolbar variant="ghost" />
      <Badge variant="secondary">Import</Badge>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Filter 1</dt>
        <dd>filter</dd>
        <dt>Share 2</dt>
        <dd>details</dd>
        <dt>Print 3</dt>
        <dd>details</dd>
        <dt>Filter 4</dt>
        <dd>duplicate</dd>
      </dl>
    </div>
  );
}
