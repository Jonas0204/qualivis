import { useEffect, useState } from 'react';
import { IconButton } from '../ui/IconButton/IconButton';
import { Modal } from '../ui/Modal/Modal';

type LanguageSwitcherProps = {
  title?: string;
  compact?: boolean;
};

export function LanguageSwitcher({ title, compact }: LanguageSwitcherProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <div className="language-switcher">
      <IconButton size="small" />
      <Modal />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
}
