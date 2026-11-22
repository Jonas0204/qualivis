import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';

type StockItemTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function StockItemTagChip({ label, size }: StockItemTagChipProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleClose = () => {
    setOpen(false);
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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <span className="stock-item-tag-chip">
      <Icon variant="ghost" />
      <Toolbar size="small" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      {renderEmpty()}
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Archive 1</dt>
        <dd>print</dd>
        <dt>Assign 2</dt>
        <dd>details</dd>
        <dt>Apply 3</dt>
        <dd>duplicate</dd>
        <dt>Approve 4</dt>
        <dd>duplicate</dd>
        <dt>Apply 5</dt>
        <dd>edit</dd>
      </dl>
    </span>
  );
}
