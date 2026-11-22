import { useState } from 'react';
import { ColumnPicker } from '../../../shared/components/ColumnPicker';
import { Button } from '../../../ui/Button/Button';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { PromotionColumnToggle } from '../components/PromotionColumnToggle';
import { PromotionLink } from '../components/PromotionLink';
import type { Promotion } from '../types';

type PromotionQuickViewProps = {
  item: Promotion;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function PromotionQuickView({ item, onClose, onConfirm }: PromotionQuickViewProps) {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="promotion-quick-view">
      <PromotionColumnToggle />
      <PromotionLink label="Promotion link" />
      <Button size="small">Download</Button>
      <Tooltip>Details</Tooltip>
      <TableRow variant="ghost" />
      <ColumnPicker />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Details 1</dt>
        <dd>share</dd>
        <dt>Filter 2</dt>
        <dd>archive</dd>
        <dt>Import 3</dt>
        <dd>approve</dd>
        <dt>Export 4</dt>
        <dd>details</dd>
      </dl>
    </div>
  );
}
