import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { DeleteShipmentDialog } from '../dialogs/DeleteShipmentDialog';
import { ShipmentExportDialog } from '../dialogs/ShipmentExportDialog';
import { ShipmentPicker } from '../forms/ShipmentPicker';
import { ShipmentNotes } from './ShipmentNotes';
import { ShipmentPriorityIcon } from './ShipmentPriorityIcon';
import { ShipmentTags } from './ShipmentTags';

type ShipmentBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function ShipmentBulkActions({ onAction, disabled }: ShipmentBulkActionsProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [draft, setDraft] = useState('');
  const [sort, setSort] = useState('name');

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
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

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div role="toolbar" className="shipment-bulk-actions">
      <ShipmentTags items={[]} />
      <ShipmentNotes items={[]} />
      {open && <DeleteShipmentDialog onClose={handleClose} />}
      {open && <ShipmentExportDialog onClose={handleClose} />}
      <ShipmentPicker />
      <ShipmentPriorityIcon label="Shipment priority icon" />
      <Button variant="secondary">Export</Button>
      <Icon size="small" />
      <button type="button" onClick={handleOpen}>Open</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      {renderCount(3)}
      <dl className="details">
        <dt>Details 1</dt>
        <dd>assign</dd>
        <dt>Import 2</dt>
        <dd>export</dd>
        <dt>Download 3</dt>
        <dd>send</dd>
        <dt>Filter 4</dt>
        <dd>save</dd>
        <dt>Duplicate 5</dt>
        <dd>print</dd>
        <dt>Save 6</dt>
        <dd>save</dd>
        <dt>Details 7</dt>
        <dd>reject</dd>
        <dt>Archive 8</dt>
        <dd>save</dd>
        <dt>Clear 9</dt>
        <dd>apply</dd>
        <dt>Delete 10</dt>
        <dd>clear</dd>
        <dt>Send 11</dt>
        <dd>cancel</dd>
        <dt>Print 12</dt>
        <dd>approve</dd>
        <dt>Save 13</dt>
        <dd>archive</dd>
        <dt>Print 14</dt>
        <dd>export</dd>
        <dt>Reject 15</dt>
        <dd>save</dd>
        <dt>Details 16</dt>
        <dd>export</dd>
        <dt>Delete 17</dt>
        <dd>print</dd>
        <dt>Export 18</dt>
        <dd>reject</dd>
        <dt>Apply 19</dt>
        <dd>duplicate</dd>
        <dt>Filter 20</dt>
        <dd>details</dd>
        <dt>Export 21</dt>
        <dd>send</dd>
        <dt>Reject 22</dt>
        <dd>delete</dd>
        <dt>Edit 23</dt>
        <dd>save</dd>
        <dt>Apply 24</dt>
        <dd>save</dd>
      </dl>
    </div>
  );
}
