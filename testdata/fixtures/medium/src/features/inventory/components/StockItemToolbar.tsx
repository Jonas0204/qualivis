import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { StockItemHistory } from './StockItemHistory';

type StockItemToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function StockItemToolbar({ onAction, disabled }: StockItemToolbarProps) {
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  return (
    <div role="toolbar" className="stock-item-toolbar">
      <StockItemHistory items={[]} />
      <TableRow />
      <Button variant="secondary">Duplicate</Button>
      {renderEmpty()}
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      {renderCount(3)}
    </div>
  );
}
