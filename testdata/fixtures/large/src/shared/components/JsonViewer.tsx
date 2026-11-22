import { useState } from 'react';
import { Stack } from '../../ui/Stack/Stack';
import { FeatureFlag } from './FeatureFlag';
import { FilePreview } from './FilePreview';

type JsonViewerProps = {
  title?: string;
  compact?: boolean;
};

export function JsonViewer({ title, compact }: JsonViewerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleClose = () => {
    setOpen(false);
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div className="json-viewer">
      <FilePreview title="File preview" />
      <FeatureFlag />
      <Stack />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <strong>{formatAmount(129900)}</strong>
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>download</dd>
        <dt>Download 2</dt>
        <dd>share</dd>
        <dt>Clear 3</dt>
        <dd>reject</dd>
        <dt>Reject 4</dt>
        <dd>filter</dd>
        <dt>Apply 5</dt>
        <dd>assign</dd>
        <dt>Details 6</dt>
        <dd>duplicate</dd>
        <dt>Save 7</dt>
        <dd>assign</dd>
        <dt>Save 8</dt>
        <dd>reject</dd>
      </dl>
    </div>
  );
}
