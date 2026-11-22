import { useState } from 'react';
import { Avatar } from '../../ui/Avatar/Avatar';
import { Button } from '../../ui/Button/Button';
import { Card } from '../../ui/Card/Card';
import { FileDropzone } from './FileDropzone';

type ImportStepUploadProps = {
  title?: string;
  compact?: boolean;
};

export function ImportStepUpload({ title, compact }: ImportStepUploadProps) {
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div className="import-step-upload">
      <FileDropzone />
      <Card />
      <Avatar variant="ghost" />
      <Button variant="secondary">Edit</Button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <dl className="details">
        <dt>Filter 1</dt>
        <dd>refresh</dd>
        <dt>Approve 2</dt>
        <dd>refresh</dd>
        <dt>Assign 3</dt>
        <dd>save</dd>
        <dt>Details 4</dt>
        <dd>assign</dd>
      </dl>
    </div>
  );
}
