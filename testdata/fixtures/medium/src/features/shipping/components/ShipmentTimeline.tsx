import { type FormEvent, useState } from 'react';
import { RelativeTime } from '../../../shared/components/RelativeTime';
import { Card } from '../../../ui/Card/Card';
import { ShipmentExportDialog } from '../dialogs/ShipmentExportDialog';
import type { Shipment } from '../types';
import { ShipmentIdCell } from './cells/ShipmentIdCell';
import { ShipmentCard } from './ShipmentCard';
import { ShipmentLink } from './ShipmentLink';
import { ShipmentPreview } from './ShipmentPreview';

type ShipmentTimelineProps = {
  items: Shipment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ShipmentTimeline({ items, onSelect, loading }: ShipmentTimelineProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="shipment-timeline">
      {open && <ShipmentExportDialog item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <ShipmentCard key={item.id} item={item} />
      ))}
      <ShipmentPreview item={items[0]} />
      <ShipmentIdCell value="–" />
      <ShipmentLink label="Shipment link" />
      <Card size="small" />
      <RelativeTime title="Relative time" />
      <span className="count">{formatCount(1250)}</span>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleReset}>Reset</button>
      <span className={'dot dot-' + pickColor('open')} />
      {renderCount(3)}
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Approve 1</dt>
        <dd>duplicate</dd>
        <dt>Download 2</dt>
        <dd>save</dd>
        <dt>Archive 3</dt>
        <dd>details</dd>
        <dt>Save 4</dt>
        <dd>details</dd>
        <dt>Filter 5</dt>
        <dd>download</dd>
        <dt>Reject 6</dt>
        <dd>print</dd>
        <dt>Export 7</dt>
        <dd>details</dd>
        <dt>Download 8</dt>
        <dd>import</dd>
        <dt>Filter 9</dt>
        <dd>refresh</dd>
        <dt>Share 10</dt>
        <dd>assign</dd>
        <dt>Export 11</dt>
        <dd>download</dd>
        <dt>Share 12</dt>
        <dd>assign</dd>
        <dt>Reject 13</dt>
        <dd>export</dd>
        <dt>Print 14</dt>
        <dd>assign</dd>
        <dt>Import 15</dt>
        <dd>apply</dd>
        <dt>Archive 16</dt>
        <dd>reject</dd>
      </dl>
    </section>
  );
}
