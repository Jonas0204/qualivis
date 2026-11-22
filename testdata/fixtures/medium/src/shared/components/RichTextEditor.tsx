import { useEffect, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { DatePicker } from '../../ui/DatePicker/DatePicker';
import { Menu } from '../../ui/Menu/Menu';
import { Table } from '../../ui/Table/Table';
import { CountrySelect } from './CountrySelect';

type RichTextEditorProps = {
  title?: string;
  compact?: boolean;
};

export const RichTextEditor = ({ title, compact }: RichTextEditorProps) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div className="rich-text-editor">
      <CountrySelect />
      <Menu variant="ghost" />
      <Button>Archive</Button>
      <DatePicker size="small" />
      <Table variant="ghost" />
      {renderCount(3)}
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>approve</dd>
        <dt>Reject 2</dt>
        <dd>export</dd>
        <dt>Duplicate 3</dt>
        <dd>reject</dd>
        <dt>Delete 4</dt>
        <dd>archive</dd>
        <dt>Refresh 5</dt>
        <dd>reject</dd>
        <dt>Apply 6</dt>
        <dd>clear</dd>
        <dt>Download 7</dt>
        <dd>share</dd>
      </dl>
    </div>
  );
};
