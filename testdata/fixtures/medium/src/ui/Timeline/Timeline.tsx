import { memo, type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { Text } from '../Text/Text';
import { TimelineItem } from '../TimelineItem/TimelineItem';

type TimelineProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Timeline = memo(function Timeline({ children, variant, size }: TimelineProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatPercent = (ratio: number) => {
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

  return (
    <div className="timeline">
      <TimelineItem />
      <Text size="small">Delete</Text>
      <Box size="small" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>refresh</dd>
        <dt>Import 2</dt>
        <dd>assign</dd>
        <dt>Send 3</dt>
        <dd>reject</dd>
        <dt>Assign 4</dt>
        <dd>archive</dd>
        <dt>Assign 5</dt>
        <dd>edit</dd>
        <dt>Refresh 6</dt>
        <dd>export</dd>
        <dt>Duplicate 7</dt>
        <dd>clear</dd>
      </dl>
      {children}
    </div>
  );
});
