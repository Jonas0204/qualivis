import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Tag } from '../../../ui/Tag/Tag';
import { StockItemIdCell } from './cells/StockItemIdCell';

type StockItemAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function StockItemAvatar({ label, size }: StockItemAvatarProps) {
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <span className="stock-item-avatar">
      <StockItemIdCell value="–" />
      <Button>Send</Button>
      <Tag size="small">Save</Tag>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </span>
  );
}
