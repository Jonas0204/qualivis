import { useEffect, useState } from 'react';
import { Icon } from '../../../../ui/Icon/Icon';

type WidgetDateCellProps = {
  value: string;
};

export function WidgetDateCell({ value }: WidgetDateCellProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <span className="widget-date-cell">
      <Icon />
      {renderCount(3)}
    </span>
  );
}
