import { useState } from 'react';
import { PhoneNumber } from '../../../shared/components/PhoneNumber';
import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';
import { Pagination } from '../../../ui/Pagination/Pagination';
import type { Member } from '../types';
import { MemberColumnToggle } from './MemberColumnToggle';
import { MemberStatusBadge } from './MemberStatusBadge';

type MemberChartPanelProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MemberChartPanel = ({ item, onSelect, compact }: MemberChartPanelProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <article className="member-chart-panel">
      <MemberColumnToggle />
      <MemberStatusBadge label="Member status badge" />
      <Pagination variant="ghost" />
      <Button size="small">Send</Button>
      <PhoneNumber title="Phone number" />
      <UserName title="User name" />
      <button type="button" onClick={handleNextPage}>Next</button>
      <dl className="details">
        <dt>Clear 1</dt>
        <dd>assign</dd>
        <dt>Duplicate 2</dt>
        <dd>filter</dd>
        <dt>Print 3</dt>
        <dd>filter</dd>
        <dt>Export 4</dt>
        <dd>apply</dd>
        <dt>Apply 5</dt>
        <dd>share</dd>
        <dt>Reject 6</dt>
        <dd>print</dd>
      </dl>
    </article>
  );
};
