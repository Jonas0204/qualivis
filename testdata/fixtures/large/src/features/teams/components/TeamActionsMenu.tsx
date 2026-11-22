import { type FormEvent, memo, useEffect, useState } from 'react';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { MemberLink } from '../../users/components/MemberLink';

type TeamActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const TeamActionsMenu = memo(function TeamActionsMenu({ onAction, disabled }: TeamActionsMenuProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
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

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div role="toolbar" className="team-actions-menu">
      <TableRow variant="ghost" />
      <MemberLink label="Member link" />
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      {renderCount(3)}
    </div>
  );
});
