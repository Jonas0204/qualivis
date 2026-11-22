import { forwardRef, type ReactNode, useEffect, useState } from 'react';
import { Icon } from '../Icon/Icon';
import { Image } from '../Image/Image';
import { TextInput } from '../TextInput/TextInput';

type SearchFieldProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const SearchField = forwardRef<HTMLElement, SearchFieldProps>(({ children, variant, size }, ref) => {
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <div className="search-field" ref={ref}>
      <TextInput variant="ghost" />
      <Icon />
      <Image variant="ghost" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      {children}
    </div>
  );
});
