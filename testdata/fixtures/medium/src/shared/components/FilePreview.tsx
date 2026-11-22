import { useState } from 'react';
import { Button } from '../../ui/Button/Button';

type FilePreviewProps = {
  title?: string;
  compact?: boolean;
};

export function FilePreview({ title, compact }: FilePreviewProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <div className="file-preview">
      <Button size="small">Archive</Button>
      <button type="button" onClick={handleReset}>Reset</button>
    </div>
  );
}
