import { useEffect, useState } from 'react';
import { BulkActionBar } from '../../../shared/components/BulkActionBar';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { Icon } from '../../../ui/Icon/Icon';

type WidgetTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function WidgetTooltip({ label, size }: WidgetTooltipProps) {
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
    <span className="widget-tooltip">
      <Icon size="small" />
      <BulkActionBar title="Bulk action bar" />
      <MoneyAmount />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </span>
  );
}
