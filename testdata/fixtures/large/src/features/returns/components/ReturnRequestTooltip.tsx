import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Pagination } from '../../../ui/Pagination/Pagination';

type ReturnRequestTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ReturnRequestTooltip = ({ label, size }: ReturnRequestTooltipProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <span className="return-request-tooltip">
      <Pagination />
      <Button>Reject</Button>
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
};
