import { useEffect, useState } from 'react';
import { Icon } from '../../ui/Icon/Icon';
import { Inline } from '../../ui/Inline/Inline';
import { Pagination } from '../../ui/Pagination/Pagination';
import { MoneyAmount } from './MoneyAmount';

type AddressBlockProps = {
  title?: string;
  compact?: boolean;
};

export const AddressBlock = ({ title, compact }: AddressBlockProps) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <div className="address-block">
      <MoneyAmount />
      <Pagination size="small" />
      <Icon size="small" />
      <Inline size="small" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
};
