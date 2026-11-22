import { memo, useState } from 'react';
import { Icon } from '../../../../ui/Icon/Icon';
import { ProductPreview } from '../../../products/components/ProductPreview';

type StockItemDateCellProps = {
  value: string;
};

export const StockItemDateCell = memo(function StockItemDateCell({ value }: StockItemDateCellProps) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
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

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <span className="stock-item-date-cell">
      <Icon size="small" />
      <ProductPreview />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Filter 1</dt>
        <dd>assign</dd>
        <dt>Assign 2</dt>
        <dd>export</dd>
        <dt>Download 3</dt>
        <dd>save</dd>
        <dt>Delete 4</dt>
        <dd>save</dd>
        <dt>Delete 5</dt>
        <dd>delete</dd>
      </dl>
    </span>
  );
});
